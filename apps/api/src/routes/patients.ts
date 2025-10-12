import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { z } from 'zod';

export const router = Router();

router.use(requireAuth);

const patientSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email().optional().or(z.literal('').transform(() => undefined)),
  phone: z.string().optional(),
  dateOfBirth: z.string().datetime().optional()
});

router.get('/', async (req: AuthRequest, res) => {
  const patients = await prisma.patient.findMany({
    where: { therapistId: req.user!.id },
    orderBy: { createdAt: 'desc' }
  });
  res.json(patients);
});

router.post('/', async (req: AuthRequest, res) => {
  const parsed = patientSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.format());
  const data = parsed.data;
  const patient = await prisma.patient.create({ data: { ...data, therapistId: req.user!.id } });
  res.status(201).json(patient);
});

router.get('/:id', async (req: AuthRequest, res) => {
  const patient = await prisma.patient.findFirst({ where: { id: req.params.id, therapistId: req.user!.id } });
  if (!patient) return res.status(404).json({ error: 'Not found' });
  res.json(patient);
});

router.put('/:id', async (req: AuthRequest, res) => {
  const parsed = patientSchema.partial().safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.format());
  const updated = await prisma.patient.update({ where: { id: req.params.id }, data: parsed.data });
  res.json(updated);
});

router.delete('/:id', async (req: AuthRequest, res) => {
  await prisma.patient.delete({ where: { id: req.params.id } });
  res.status(204).send();
});
