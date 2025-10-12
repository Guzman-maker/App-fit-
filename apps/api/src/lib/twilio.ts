import Twilio from 'twilio';

const sid = process.env.TWILIO_ACCOUNT_SID || '';
const token = process.env.TWILIO_AUTH_TOKEN || '';
export const twilio = sid && token ? Twilio(sid, token) : null as any;

export async function sendSms(to: string, body: string) {
  if (!twilio || !process.env.TWILIO_FROM_NUMBER) return;
  await twilio.messages.create({ from: process.env.TWILIO_FROM_NUMBER, to, body });
}
