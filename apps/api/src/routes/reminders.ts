import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { z } from 'zod';

export const router = Router();
router.use(requireAuth);

const reminderSchema = z.object({
  appointmentId: z.string().cuid(),
  type: z.enum(['EMAIL', 'SMS']),
  scheduledAt: z.string().datetime()
});

router.get('/', async (req: AuthRequest, res) => {
  const reminders = await prisma.reminder.findMany({
    where: { appointment: { therapistId: req.user!.id } },
    orderBy: { scheduledAt: 'desc' }
  });
  res.json(reminders);
});

router.post('/', async (req: AuthRequest, res) => {
  const parsed = reminderSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.format());
  const reminder = await prisma.reminder.create({ data: parsed.data });
  res.status(201).json(reminder);
});
