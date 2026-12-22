import React, { useState } from 'react';
import { FaIcon } from './FaIcon';
import { HandArrow, TapeStrip } from './ScrapbookElements';
import { ASSETS, PROFILE } from '../data/portfolioData';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const FIELD_LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  message: 2000,
} as const;

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [deliveredName, setDeliveredName] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot field

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const validateForm = (): string | null => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) return 'Please enter your name.';
    if (trimmedName.length > FIELD_LIMITS.name) {
      return `Name must be ${FIELD_LIMITS.name} characters or fewer.`;
    }
    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      return 'Please enter a valid email address.';
    }
    if (trimmedEmail.length > FIELD_LIMITS.email) {
      return `Email must be ${FIELD_LIMITS.email} characters or fewer.`;
    }
    if (trimmedSubject.length > FIELD_LIMITS.subject) {
      return `Subject must be ${FIELD_LIMITS.subject} characters or fewer.`;
    }
    if (trimmedMessage.length < 2) {
      return 'Please write a short message before sending.';
    }
    if (trimmedMessage.length > FIELD_LIMITS.message) {
      return `Message must be ${FIELD_LIMITS.message} characters or fewer.`;
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSending(true);
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      });

      const payload = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || payload?.ok !== true) {
        throw new Error(
          payload?.error ||
            'Could not deliver your note right now. Please try again or email me directly.'
        );
      }

      setDeliveredName(name.trim());
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setWebsite('');
      setSent(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not deliver your note right now. Please try again or email me directly.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative px-5 sm:px-10 md:px-14 pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Top handwritten lead-in + oversized CONTACT typography */}
        <div className="text-center relative mb-12">
          <p className="font-hand text-3xl sm:text-4xl font-bold text-[#F04C91] -rotate-2 mb-1">
            Don&apos;t be a stranger!
          </p>
          <div className="relative inline-block">
            <h2 className="font-display text-[clamp(4rem,13vw,9rem)] leading-[0.86] text-[#171512] tracking-tight">
              CONTACT
            </h2>
            {/* Smiley graphic stamp */}
            <div className="hidden sm:flex absolute -top-5 -right-12 md:-right-16 w-16 h-16 md:w-20 md:h-20 rounded-full border-[3px] border-[#171512] bg-[#F6CB43] items-center justify-center shadow-brutal rotate-12 animate-float">
              <FaIcon name="face-smile-regular" size={38} className="text-[#171512]" />
            </div>
          </div>
        </div>

        {/* Asymmetrical scrapbook spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left column: Taped stationery photo + avatar + note */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative bg-white p-2.5 pb-4 border-2 border-[#171512] shadow-brutal-lg -rotate-2 hover:rotate-0 transition-transform duration-300">
              <TapeStrip variant="pink" width={78} rotate={-9} className="-top-3 left-6" />
              <div className="overflow-hidden border border-[#171512] aspect-[4/3]">
                <img
                  src={ASSETS.contactCollage}
                  alt="Analog airmail envelope, yellow note under masking tape, enamel paperclips, and fountain pen"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="font-hand text-xl text-[#171512] mt-2 text-center">
                send a real-ish postcard!
              </p>
            </div>

            {/* Coloured torn note invitation */}
            <div className="relative torn-note bg-[#F6CB43] border-2 border-[#171512] p-5 shadow-brutal rotate-1">
              <div className="flex items-center gap-3 mb-2">
                <img
                  src={ASSETS.githubAvatar}
                  alt="Monisola Snoopy avatar"
                  className="w-11 h-11 rounded-full border-2 border-[#171512] object-cover"
                />
                <div>
                  <p className="font-display text-xl leading-none text-[#171512]">
                    OPEN TO WORK
                  </p>
                  <p className="font-mono-meta text-[10px] font-semibold text-[#171512]/80">
                    FULL-TIME · INTERNSHIPS · COLLABS
                  </p>
                </div>
              </div>
              <p className="font-hand text-2xl font-bold leading-snug text-[#171512]">
                Building something clever, weird, or genuinely useful? Drop a note — I reply fast and love good engineering chats.
              </p>
            </div>

            {/* Direct Email + Copy button */}
            <div className="border-2 border-[#171512] bg-[#FAF9F4] p-4 shadow-brutal-sm">
              <p className="font-mono-meta text-[10px] text-[#3c3832] mb-1.5">
                DIRECT EMAIL
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-sans-editorial text-lg font-bold text-[#171512] hover:text-[#3157D5] underline decoration-2 decoration-[#F6CB43] break-all"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-[#171512] bg-[#A9DDC6] font-mono-meta text-[10px] font-bold cursor-pointer hover:bg-[#171512] hover:text-[#F6CB43] transition-colors"
                >
                  <FaIcon name={copied ? 'check' : 'copy'} size={11} />
                  {copied ? 'COPIED!' : 'COPY'}
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Playful quick message pad */}
          <div className="lg:col-span-7">
            <div className="relative border-2 border-[#171512] bg-[#FAF9F4] p-6 sm:p-8 shadow-brutal-lg rotate-[0.6deg]">
              <TapeStrip variant="mint" width={88} rotate={6} className="-top-3 right-10" />
              <TapeStrip variant="yellow" width={66} rotate={-11} className="-top-3 left-8" />

              <div className="flex items-center justify-between gap-3 pb-4 border-b-2 border-[#171512] mb-6">
                <div>
                  <p className="font-mono-meta text-[10px] font-semibold text-[#3157D5]">
                    MEMO PAD · NO. 004
                  </p>
                  <h3 className="font-display text-4xl sm:text-5xl leading-none text-[#171512] mt-1">
                    LET&apos;S TALK
                  </h3>
                </div>
                <img
                  src={ASSETS.stickerStarFolder}
                  alt="Star sticker"
                  className="w-12 h-12 object-cover border-2 border-[#171512] rotate-6 bg-white hidden sm:block"
                />
              </div>

              {sent ? (
                <div className="py-10 text-center space-y-4 animate-stamp-in">
                  <div className="w-16 h-16 mx-auto rounded-full border-2 border-[#171512] bg-[#A9DDC6] flex items-center justify-center shadow-brutal-sm -rotate-6">
                    <FaIcon name="check" size={24} className="text-[#171512]" />
                  </div>
                  <div className="inline-block border-2 border-[#171512] bg-[#F6CB43] px-3 py-0.5 font-mono-meta text-[10px] font-bold rotate-1 shadow-brutal-sm">
                    DISPATCHED · AIRMAIL
                  </div>
                  <h4 className="font-display text-4xl text-[#171512]">
                    NOTE DELIVERED!
                  </h4>
                  <p className="font-hand text-2xl text-[#171512] max-w-md mx-auto">
                    {deliveredName ? `Thanks ${deliveredName}! ` : ''}
                    Your note has been delivered! I&apos;ll get back to you soon.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setDeliveredName('');
                        setError(null);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-[#171512] bg-[#171512] text-[#F6CB43] font-mono-meta text-xs font-bold shadow-brutal-sm hover:bg-[#3157D5] hover:text-white transition-colors cursor-pointer"
                    >
                      <FaIcon name="paper-plane" size={11} />
                      WRITE ANOTHER
                    </button>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-[#171512] bg-white font-mono-meta text-xs font-bold hover:bg-[#A9DDC6] transition-colors"
                    >
                      <FaIcon name="envelope" size={12} /> EMAIL DIRECTLY
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Honeypot field for lightweight spam filtering */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
                  >
                    <label htmlFor="contact-website">Leave this field empty</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-meta text-[11px] font-semibold mb-1.5"
                      >
                        YOUR NAME *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.name}
                        disabled={sending}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="Ada Lovelace"
                        className="w-full px-3.5 py-2.5 border-2 border-[#171512] bg-white font-body text-sm focus:bg-[#FFFDF5] disabled:opacity-60 transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-meta text-[11px] font-semibold mb-1.5"
                      >
                        EMAIL *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        maxLength={FIELD_LIMITS.email}
                        disabled={sending}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="ada@example.com"
                        className="w-full px-3.5 py-2.5 border-2 border-[#171512] bg-white font-body text-sm focus:bg-[#FFFDF5] disabled:opacity-60 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono-meta text-[11px] font-semibold mb-1.5"
                    >
                      SUBJECT <span className="text-[#3c3832]/70">(OPTIONAL)</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      maxLength={FIELD_LIMITS.subject}
                      disabled={sending}
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Role inquiry, collaboration, or just saying hi"
                      className="w-full px-3.5 py-2.5 border-2 border-[#171512] bg-white font-body text-sm focus:bg-[#FFFDF5] disabled:opacity-60 transition-colors"
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block font-mono-meta text-[11px] font-semibold"
                      >
                        MESSAGE *
                      </label>
                      <span className="font-mono-meta text-[10px] text-[#3c3832]/75">
                        {message.length}/{FIELD_LIMITS.message}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      maxLength={FIELD_LIMITS.message}
                      disabled={sending}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Tell me about the role, project, or wild idea..."
                      className="w-full px-3.5 py-2.5 border-2 border-[#171512] bg-white font-body text-sm focus:bg-[#FFFDF5] disabled:opacity-60 transition-colors resize-y"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="border-2 border-[#171512] bg-[#F04C91]/15 px-3.5 py-2.5 font-mono-meta text-[11px] font-semibold text-[#171512] shadow-brutal-sm"
                    >
                      {error}
                    </div>
                  )}

                  {sending && (
                    <p
                      aria-live="polite"
                      className="font-hand text-xl font-bold text-[#3157D5] flex items-center gap-2"
                    >
                      <span className="inline-block w-2 h-2 rounded-full bg-[#3157D5] animate-status-ping" />
                      Sending your note...
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 border-2 border-[#171512] bg-[#171512] text-[#F7F6F2] font-mono-meta text-xs font-bold shadow-brutal hover:bg-[#3157D5] disabled:opacity-70 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <FaIcon
                        name="paper-plane"
                        size={12}
                        className={`text-[#F6CB43] ${sending ? 'animate-send-bob' : ''}`}
                      />
                      {sending ? 'SENDING YOUR NOTE...' : 'SEND NOTE'}
                    </button>
                    <HandArrow direction="right" className="w-12 h-6 hidden sm:block" stroke="#F04C91" />
                    <div className="flex items-center gap-2">
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="w-10 h-10 border-2 border-[#171512] bg-[#F6CB43] text-[#171512] flex items-center justify-center shadow-brutal-sm hover:-translate-y-0.5 transition-transform"
                      >
                        <FaIcon name="github" size={16} />
                      </a>
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                        className="w-10 h-10 border-2 border-[#171512] bg-[#A9DDC6] text-[#171512] flex items-center justify-center shadow-brutal-sm hover:-translate-y-0.5 transition-transform"
                      >
                        <FaIcon name="linkedin" size={15} />
                      </a>
                      <a
                        href={PROFILE.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="WhatsApp"
                        className="w-10 h-10 border-2 border-[#171512] bg-[#25D366] text-white flex items-center justify-center shadow-brutal-sm hover:-translate-y-0.5 transition-transform"
                      >
                        <FaIcon name="whatsapp" size={17} />
                      </a>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
