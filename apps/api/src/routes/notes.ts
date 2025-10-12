import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { z } from 'zod';

export const router = Router();
router.use(requireAuth);

const noteSchema = z.object({
  patientId: z.string().cuid(),
  appointmentId: z.string().cuid().optional(),
  content: z.string().min(1)
});

router.get('/patient/:patientId', async (req: AuthRequest, res) => {
  const notes = await prisma.clinicalNote.findMany({
    where: { patientId: req.params.patientId, therapistId: req.user!.id },
    orderBy: { createdAt: 'desc' }
  });
  res.json(notes);
});

router.post('/', async (req: AuthRequest, res) => {
  const parsed = noteSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.format());
  const note = await prisma.clinicalNote.create({ data: { ...parsed.data, therapistId: req.user!.id } });
  res.status(201).json(note);
});
