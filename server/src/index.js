import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { PrismaClient } from '@prisma/client';
import authRoutes from './auth/auth.routes.js';
import itemRoutes from './items/items.routes.js';
import reportRoutes from './reports/reports.routes.js';

const app = express();
const prisma = new PrismaClient();

app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', async (_req, res) => {
  const now = await prisma.$queryRaw`SELECT NOW()`;
  res.json({ ok: true, now });
});

app.use('/auth', authRoutes);
app.use('/items', itemRoutes);
app.use('/reports', reportRoutes);

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`API listening on ${port}`));
