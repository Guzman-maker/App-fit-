import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { requireAuth, AuthRequest } from '../middleware/auth';
import Stripe from 'stripe';
import { z } from 'zod';

export const router = Router();
router.use(requireAuth);

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-06-20' });

router.post('/checkout-session', async (req: AuthRequest, res) => {
  const schema = z.object({ priceId: z.string() });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.format());
  const { priceId } = parsed.data;

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${req.headers.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${req.headers.origin}/billing`
  });
  res.json({ id: session.id, url: session.url });
});

router.get('/invoices', async (req: AuthRequest, res) => {
  const invoices = await prisma.invoice.findMany({ where: { therapistId: req.user!.id }, orderBy: { createdAt: 'desc' } });
  res.json(invoices);
});
