import { Resend } from 'resend';

export const resend = new Resend(process.env.RESEND_API_KEY || '');

export async function sendEmail(to: string, subject: string, html: string) {
  if (!process.env.RESEND_API_KEY) return;
  await resend.emails.send({ from: process.env.RESEND_FROM_EMAIL || 'no-reply@example.com', to, subject, html });
}
