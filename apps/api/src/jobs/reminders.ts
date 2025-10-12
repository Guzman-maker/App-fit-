import { prisma } from '../lib/prisma';
import { sendEmail } from '../lib/resend';
import { sendSms } from '../lib/twilio';
import cron from 'node-cron';

export function startReminderJob() {
  cron.schedule('* * * * *', async () => {
    const now = new Date();
    const due = await prisma.reminder.findMany({
      where: { status: 'PENDING', scheduledAt: { lte: now } },
      include: { appointment: { include: { patient: true, therapist: true } } }
    });
    for (const r of due) {
      try {
        const patient = r.appointment.patient;
        const therapist = r.appointment.therapist;
        const start = new Date(r.appointment.start).toLocaleString();
        if (r.type === 'EMAIL' && patient.email) {
          await sendEmail(patient.email, 'Recordatorio de cita', `<p>Hola ${patient.firstName}, recuerda tu cita el ${start}.</p>`);
        }
        if (r.type === 'SMS' && patient.phone) {
          await sendSms(patient.phone, `Recordatorio: tienes una cita el ${start}`);
        }
        await prisma.reminder.update({ where: { id: r.id }, data: { status: 'SENT', sentAt: new Date() } });
      } catch (err: any) {
        await prisma.reminder.update({ where: { id: r.id }, data: { status: 'FAILED', error: String(err?.message || err) } });
      }
    }
  });
}
