import emailjs from '@emailjs/browser';
import { PROFILE } from '../data/profiles';

const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_q2sp73f';
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_uxho1vf';
const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'r5FFQaokHr1efrSNh';

export function buildMailtoHref({ name = '', email = '', subject = '', message = '' }) {
  const cleanSubject = subject.trim() || 'Portfolio Contact';
  const body = `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(body)}`;
}

export async function sendContactEmail({ name, email, subject, message }) {
  const templateParams = {
    from_name: name,
    name,
    from_email: email,
    email,
    reply_to: email,
    subject,
    title: subject,
    message,
    time: new Date().toLocaleString(),
  };

  try {
    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      { publicKey: EMAILJS_PUBLIC_KEY }
    );
    return response;
  } catch (err) {
    const reason =
      (err && typeof err === 'object' && 'text' in err && err.text) ||
      (err instanceof Error && err.message) ||
      'Unable to send right now. Please try Open Email App.';
    throw new Error(String(reason));
  }
}
