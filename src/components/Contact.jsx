import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/profiles';
import { buildMailtoHref, sendContactEmail } from '../services/emailService';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ kind: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const mailtoHref = useMemo(
    () => buildMailtoHref({ name, email, subject, message }),
    [name, email, subject, message]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    const nextErrors = {};
    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (trimmedSubject.length < 2) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        kind: 'error',
        text: 'Please review the highlighted fields before sending.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ kind: 'idle', text: '' });

    try {
      await sendContactEmail({
        name: trimmedName,
        email: trimmedEmail,
        subject: trimmedSubject,
        message: trimmedMessage,
      });

      setStatus({
        kind: 'success',
        text: 'Your message has been sent successfully.',
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setErrors({});
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Unable to send right now. Please use Open Email App.';
      setStatus({ kind: 'error', text: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-surface py-16">
      <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.4px] font-semibold text-on-surface">
            Contact
          </h2>
          <p className="text-[16px] leading-[26px] text-on-surface-variant max-w-md">
            Open to software engineering internships, full-stack projects, and open-source
            collaboration.
          </p>

          <div className="flex flex-col gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-on-surface-variant transition-colors"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-border-strong bg-surface-container text-on-surface text-[12px] font-medium hover:bg-border-subtle transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-success" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1 text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-on-surface-variant transition-colors"
            >
              <span>github.com/{PROFILE.githubHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1 text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-on-surface-variant transition-colors"
            >
              <span>{PROFILE.linkedinLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-surface-container border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] font-medium text-on-surface">Name</span>
              <input
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded bg-surface border border-border-strong text-on-surface text-[14px] placeholder:text-on-surface-variant/70 transition-colors"
              />
              {errors.name && <span className="text-[12px] text-error">{errors.name}</span>}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] font-medium text-on-surface">Email</span>
              <input
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded bg-surface border border-border-strong text-on-surface text-[14px] placeholder:text-on-surface-variant/70 transition-colors"
              />
              {errors.email && <span className="text-[12px] text-error">{errors.email}</span>}
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[14px] font-medium text-on-surface">Subject</span>
            <input
              name="subject"
              type="text"
              required
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
              }}
              placeholder="Project inquiry or collaboration"
              className="w-full px-3.5 py-2.5 rounded bg-surface border border-border-strong text-on-surface text-[14px] placeholder:text-on-surface-variant/70 transition-colors"
            />
            {errors.subject && <span className="text-[12px] text-error">{errors.subject}</span>}
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[14px] font-medium text-on-surface">Message</span>
            <textarea
              name="message"
              rows={4}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              placeholder="Write your message..."
              className="w-full px-3.5 py-2.5 rounded bg-surface border border-border-strong text-on-surface text-[14px] placeholder:text-on-surface-variant/70 resize-y transition-colors"
            />
            {errors.message && <span className="text-[12px] text-error">{errors.message}</span>}
          </label>

          {status.kind !== 'idle' && (
            <div
              role="status"
              className={`rounded border px-4 py-3 text-[14px] bg-surface ${
                status.kind === 'success'
                  ? 'border-success text-success'
                  : 'border-error text-error'
              }`}
            >
              {status.text}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary text-[14px] font-medium hover:bg-primary/90 disabled:opacity-60 transition-colors whitespace-nowrap"
            >
              {submitting ? 'Sending…' : 'Send Message'}
            </button>
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded border border-border-strong bg-surface text-on-surface text-[14px] font-medium hover:bg-surface-container transition-colors whitespace-nowrap"
            >
              Open Email App
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
