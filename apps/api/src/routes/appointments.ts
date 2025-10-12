import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { z } from 'zod';

export const router = Router();
router.use(requireAuth);

const apptSchema = z.object({
  patientId: z.string().cuid(),
  start: z.string().datetime(),
  end: z.string().datetime(),
  location: z.string().optional(),
  notes: z.string().optional()
});

router.get('/', async (req: AuthRequest, res) => {
  const appts = await prisma.appointment.findMany({
    where: { therapistId: req.user!.id },
    include: { patient: true },
    orderBy: { start: 'asc' }
  });
  res.json(appts);
});

router.post('/', async (req: AuthRequest, res) => {
  const parsed = apptSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.format());
  const { patientId, start, end, location, notes } = parsed.data;
  const appt = await prisma.appointment.create({
    data: {
      patientId,
      therapistId: req.user!.id,
      start: new Date(start),
      end: new Date(end),
      location,
      notes
    }
  });
  res.status(201).json(appt);
});

router.put('/:id', async (req: AuthRequest, res) => {
  const parsed = apptSchema.partial().safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.format());
  const updated = await prisma.appointment.update({ where: { id: req.params.id }, data: parsed.data });
  res.json(updated);
});

router.delete('/:id', async (req: AuthRequest, res) => {
  await prisma.appointment.delete({ where: { id: req.params.id } });
  res.status(204).send();
});
