import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { requireAuth, AuthRequest } from '../middleware/auth';

export const router = Router();

router.use(requireAuth);

router.post('/sessions', async (req: AuthRequest, res) => {
  const { patientId } = req.body as { patientId: string };
  const token = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60); // 1h
  const session = await prisma.patientPortalSession.create({ data: { patientId, token, expiresAt } });
  res.status(201).json({ token: session.token, expiresAt });
});

router.get('/sessions/:token', async (req, res) => {
  const s = await prisma.patientPortalSession.findUnique({ where: { token: req.params.token } });
  if (!s || s.expiresAt < new Date()) return res.status(404).json({ error: 'Invalid or expired' });
  res.json({ ok: true });
});
