import { Router } from 'express';
import type { Request, Response } from 'express';
import { stripe } from '../lib/stripe';
import { prisma } from '../lib/prisma';

export const stripeWebhooksRouter = Router();

stripeWebhooksRouter.post('/', (req: Request, res: Response) => {
  const sig = req.headers['stripe-signature'];
  if (!sig) return res.status(400).send('Missing signature');
  try {
    const event = stripe.webhooks.constructEvent((req as any).body, sig as string, process.env.STRIPE_WEBHOOK_SECRET || '');
    switch (event.type) {
      case 'invoice.paid': {
        const inv = event.data.object as any;
        prisma.invoice.updateMany({ where: { stripeInvoiceId: inv.id }, data: { status: 'PAID' } }).catch(() => {});
        break;
      }
      case 'customer.subscription.updated': {
        const sub = event.data.object as any;
        prisma.subscription.updateMany({ where: { stripeSubscriptionId: sub.id }, data: { status: sub.status.toUpperCase() } }).catch(() => {});
        break;
      }
    }
    res.json({ received: true });
  } catch (err: any) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }
});
