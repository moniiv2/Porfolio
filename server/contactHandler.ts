export interface ContactResult {
  status: number;
  body: {
    ok: boolean;
    message?: string;
    error?: string;
  };
  headers?: Record<string, string>;
}

export interface HandleContactOptions {
  body: unknown;
  clientIp: string;
  webhookUrl?: string;
  timeoutMs?: number;
  now?: Date;
}

export const CONTACT_LIMITS = {
  maxName: 100,
  maxEmail: 254,
  maxSubject: 150,
  minMessage: 2,
  maxMessage: 2000,
  maxPayloadBytes: 16_384,
} as const;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_TRACKED_IPS = 2000;

const ALLOWED_DISCORD_HOSTS = new Set([
  'discord.com',
  'discordapp.com',
  'ptb.discord.com',
  'canary.discord.com',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

interface RateEntry {
  timestamps: number[];
}

const rateBuckets = new Map<string, RateEntry>();

function pruneRateBuckets(nowMs: number): void {
  const cutoff = nowMs - RATE_LIMIT_WINDOW_MS;
  for (const [ip, entry] of rateBuckets.entries()) {
    const active = entry.timestamps.filter((t) => t > cutoff);
    if (active.length === 0) {
      rateBuckets.delete(ip);
    } else {
      entry.timestamps = active;
    }
  }
}

export function checkRateLimit(
  clientIp: string,
  nowMs: number = Date.now()
): { allowed: boolean; retryAfterSec: number } {
  if (rateBuckets.size > MAX_TRACKED_IPS) {
    pruneRateBuckets(nowMs);
  }

  const key = (clientIp || 'unknown').slice(0, 128);
  const cutoff = nowMs - RATE_LIMIT_WINDOW_MS;
  const entry = rateBuckets.get(key);
  const recent = entry ? entry.timestamps.filter((t) => t > cutoff) : [];

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? nowMs;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - nowMs) / 1000)
    );
    rateBuckets.set(key, { timestamps: recent });
    return { allowed: false, retryAfterSec };
  }

  recent.push(nowMs);
  rateBuckets.set(key, { timestamps: recent });
  return { allowed: true, retryAfterSec: 0 };
}

export function resetRateLimitsForTest(): void {
  rateBuckets.clear();
}

export function extractClientIp(
  forwardedForHeader: string | string[] | undefined,
  fallbackIp: string | undefined
): string {
  const raw = Array.isArray(forwardedForHeader)
    ? forwardedForHeader[0]
    : forwardedForHeader;
  if (typeof raw === 'string' && raw.trim().length > 0) {
    const first = raw.split(',')[0]?.trim();
    if (first) return first;
  }
  return fallbackIp?.trim() || 'unknown';
}

function sanitizeText(value: string): string {
  return value
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(CONTROL_CHARS_REGEX, '')
    .trim();
}

function escapeSingleLineForEmbed(value: string): string {
  return sanitizeText(value)
    .replace(/\n+/g, ' ')
    .replace(/@(everyone|here)/gi, '@\u200b$1')
    .replace(/[`*_~|>\\[\]]/g, '\\$&');
}

function formatMessageForEmbed(value: string): string {
  return sanitizeText(value)
    .replace(/@(everyone|here)/gi, '@\u200b$1')
    .replace(/<@([!&]?\d+)>/g, '<@\u200b$1>')
    .replace(/```/g, '`\u200b``');
}

function truncate(value: string, maxLength: number): string {
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength - 1)}…`;
}

function validateDiscordWebhookUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    if (!ALLOWED_DISCORD_HOSTS.has(parsed.hostname.toLowerCase())) return null;
    if (!parsed.pathname.startsWith('/api/webhooks/')) return null;
    if (parsed.username || parsed.password) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function buildDiscordPayload(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: Date;
}): Record<string, unknown> {
  const safeName = truncate(escapeSingleLineForEmbed(input.name), 256);
  const safeEmail = truncate(escapeSingleLineForEmbed(input.email), 256);
  const safeSubject = truncate(
    escapeSingleLineForEmbed(input.subject || 'No subject provided'),
    256
  );
  const safeMessage = truncate(formatMessageForEmbed(input.message), 3800);
  const unixSeconds = Math.floor(input.receivedAt.getTime() / 1000);

  return {
    username: 'Portfolio Mail',
    allowed_mentions: { parse: [] },
    content: '**NEW PORTFOLIO MESSAGE**',
    embeds: [
      {
        title: 'New Portfolio Contact Message',
        description: `**Message:**\n${safeMessage}`,
        color: 0x3157d5, // Portfolio cobalt blue accent (#3157D5)
        fields: [
          {
            name: 'From',
            value: safeName || 'Unknown',
            inline: true,
          },
          {
            name: 'Email',
            value: safeEmail || 'Not provided',
            inline: true,
          },
          {
            name: 'Subject',
            value: safeSubject,
            inline: false,
          },
          {
            name: 'Received',
            value: `<t:${unixSeconds}:F>`,
            inline: false,
          },
        ],
        footer: {
          text: 'Monisola Bello · Portfolio Website',
        },
        timestamp: input.receivedAt.toISOString(),
      },
    ],
  };
}

export async function handleContactSubmission(
  options: HandleContactOptions
): Promise<ContactResult> {
  const now = options.now ?? new Date();
  const body = options.body;

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Invalid request payload. Please check the form and try again.',
      },
    };
  }

  const record = body as Record<string, unknown>;

  // Guard against excessively large serialized payloads in serverless environments
  let payloadSize = 0;
  try {
    payloadSize = Buffer.byteLength(JSON.stringify(record), 'utf8');
  } catch {
    return {
      status: 400,
      body: { ok: false, error: 'Malformed request payload.' },
    };
  }
  if (payloadSize > CONTACT_LIMITS.maxPayloadBytes) {
    return {
      status: 413,
      body: {
        ok: false,
        error: 'Your message payload is too large. Please shorten your note.',
      },
    };
  }

  // Honeypot check: silently succeed without forwarding to Discord
  const honeypot = record.website;
  if (honeypot !== undefined && honeypot !== null) {
    if (typeof honeypot !== 'string') {
      return {
        status: 400,
        body: { ok: false, error: 'Invalid form submission.' },
      };
    }
    if (honeypot.trim().length > 0) {
      return {
        status: 200,
        body: {
          ok: true,
          message: "Your note has been delivered! I'll get back to you soon.",
        },
      };
    }
  }

  // Strict type checks
  const rawName = record.name;
  const rawEmail = record.email;
  const rawSubject = record.subject;
  const rawMessage = record.message;

  if (
    typeof rawName !== 'string' ||
    typeof rawEmail !== 'string' ||
    typeof rawMessage !== 'string' ||
    (rawSubject !== undefined && rawSubject !== null && typeof rawSubject !== 'string')
  ) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Please fill in your name, email address, and message.',
      },
    };
  }

  const name = sanitizeText(rawName).replace(/\n+/g, ' ');
  const email = sanitizeText(rawEmail).replace(/\n+/g, '');
  const subject =
    typeof rawSubject === 'string'
      ? sanitizeText(rawSubject).replace(/\n+/g, ' ')
      : '';
  const message = sanitizeText(rawMessage);

  if (!name) {
    return {
      status: 400,
      body: { ok: false, error: 'Please enter your name.' },
    };
  }
  if (name.length > CONTACT_LIMITS.maxName) {
    return {
      status: 400,
      body: {
        ok: false,
        error: `Name must be ${CONTACT_LIMITS.maxName} characters or fewer.`,
      },
    };
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > CONTACT_LIMITS.maxEmail) {
    return {
      status: 400,
      body: { ok: false, error: 'Please enter a valid email address.' },
    };
  }

  if (subject.length > CONTACT_LIMITS.maxSubject) {
    return {
      status: 400,
      body: {
        ok: false,
        error: `Subject must be ${CONTACT_LIMITS.maxSubject} characters or fewer.`,
      },
    };
  }

  if (!message || message.length < CONTACT_LIMITS.minMessage) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Please write a short message before sending.',
      },
    };
  }
  if (message.length > CONTACT_LIMITS.maxMessage) {
    return {
      status: 400,
      body: {
        ok: false,
        error: `Message must be ${CONTACT_LIMITS.maxMessage} characters or fewer.`,
      },
    };
  }

  // Per-IP rate limit check (applied after validation so typos don't burn quota)
  const limit = checkRateLimit(options.clientIp, now.getTime());
  if (!limit.allowed) {
    return {
      status: 429,
      headers: { 'Retry-After': String(limit.retryAfterSec) },
      body: {
        ok: false,
        error: 'Too many notes sent recently. Please wait a few minutes and try again.',
      },
    };
  }

  // Validate server-side Discord webhook URL without ever logging or leaking it
  const webhookUrl = validateDiscordWebhookUrl(
    options.webhookUrl ?? process.env.DISCORD_WEBHOOK_URL
  );
  if (!webhookUrl) {
    console.error('[contact] DISCORD_WEBHOOK_URL is missing or not a valid Discord webhook URL.');
    return {
      status: 503,
      body: {
        ok: false,
        error:
          'The contact form is temporarily unavailable. Please reach out directly by email or WhatsApp.',
      },
    };
  }

  const discordPayload = buildDiscordPayload({
    name,
    email,
    subject,
    message,
    receivedAt: now,
  });

  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? 8000;
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const discordResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(discordPayload),
      signal: controller.signal,
    });

    if (discordResponse.status === 429) {
      console.warn('[contact] Discord webhook responded with 429 rate limit.');
      return {
        status: 429,
        headers: { 'Retry-After': '30' },
        body: {
          ok: false,
          error: 'Message delivery is busy right now. Please wait a moment and try again.',
        },
      };
    }

    if (!discordResponse.ok) {
      console.error(
        `[contact] Discord webhook delivery failed with status ${discordResponse.status}.`
      );
      return {
        status: 502,
        body: {
          ok: false,
          error: 'Could not deliver your note right now. Please try again or email me directly.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        message: "Your note has been delivered! I'll get back to you soon.",
      },
    };
  } catch (err: unknown) {
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    console.error(
      isTimeout
        ? '[contact] Discord webhook request timed out.'
        : '[contact] Network error while sending Discord webhook.'
    );
    return {
      status: isTimeout ? 504 : 502,
      body: {
        ok: false,
        error: isTimeout
          ? 'Sending your note timed out. Please try again in a moment.'
          : 'Could not reach the delivery service. Please try again or email me directly.',
      },
    };
  } finally {
    clearTimeout(timer);
  }
}
