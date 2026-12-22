import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  extractClientIp,
  handleContactSubmission,
} from '../server/contactHandler.ts';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(data: unknown): void;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<void> {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({
      ok: false,
      error: 'Method not allowed. Please submit the contact form.',
    });
    return;
  }

  try {
    let parsedBody: unknown = req.body;

    if (parsedBody === undefined) {
      const chunks: Buffer[] = [];
      let total = 0;
      for await (const chunk of req) {
        const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
        total += buf.length;
        if (total > 16_384) {
          res.status(413).json({
            ok: false,
            error: 'Your message payload is too large. Please shorten your note.',
          });
          return;
        }
        chunks.push(buf);
      }
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw.trim()) {
        res.status(400).json({
          ok: false,
          error: 'Invalid request body. Please fill in the form and try again.',
        });
        return;
      }
      try {
        parsedBody = JSON.parse(raw);
      } catch {
        res.status(400).json({
          ok: false,
          error: 'Invalid request body. Please refresh and try again.',
        });
        return;
      }
    } else if (typeof parsedBody === 'string') {
      try {
        parsedBody = JSON.parse(parsedBody);
      } catch {
        res.status(400).json({
          ok: false,
          error: 'Invalid request body. Please refresh and try again.',
        });
        return;
      }
    }

    const clientIp = extractClientIp(
      req.headers['x-forwarded-for'],
      req.socket?.remoteAddress
    );

    const result = await handleContactSubmission({
      body: parsedBody,
      clientIp,
    });

    if (result.headers) {
      for (const [key, value] of Object.entries(result.headers)) {
        res.setHeader(key, value);
      }
    }
    res.status(result.status).json(result.body);
  } catch {
    console.error('[contact] Unexpected error inside Vercel serverless handler.');
    res.status(500).json({
      ok: false,
      error: 'Something went wrong while sending your note. Please try again.',
    });
  }
}
