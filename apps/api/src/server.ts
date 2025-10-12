import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';

import { router as authRouter } from './routes/auth';
import { router as patientsRouter } from './routes/patients';
import { router as appointmentsRouter } from './routes/appointments';
import { router as notesRouter } from './routes/notes';
import { router as billingRouter } from './routes/billing';
import { router as remindersRouter } from './routes/reminders';
import { stripeWebhooksRouter } from './routes/stripe-webhooks';
import { startReminderJob } from './jobs/reminders';
import { router as portalRouter } from './routes/portal';

const app = express();

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
// Stripe webhooks require raw body; mount BEFORE json parser
app.use('/api/stripe/webhook', express.raw({ type: 'application/json' }), stripeWebhooksRouter);
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());
app.use(morgan('dev'));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRouter);
app.use('/api/patients', patientsRouter);
app.use('/api/appointments', appointmentsRouter);
app.use('/api/notes', notesRouter);
app.use('/api/billing', billingRouter);
app.use('/api/reminders', remindersRouter);
app.use('/api/portal', portalRouter);

const port = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(port, () => {
  console.log(`THERAPYPRO API running on port ${port}`);
});

// Start background jobs
startReminderJob();
