import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth } from '../middleware/requireAuth.js';

const prisma = new PrismaClient();
const router = Router();
router.use(requireAuth);

router.get('/low-stock', async (_req, res) => {
  // Simple, portable implementation: fetch then filter
  const items = await prisma.item.findMany();
  const low = items.filter(i => i.quantity <= i.reorderLevel);
  res.json(low);
});

router.get('/value-by-category', async (_req, res) => {
  const items = await prisma.item.findMany();
  const agg = {};
  for (const i of items) {
    const key = i.category || 'Uncategorized';
    agg[key] = (agg[key] || 0) + Number(i.unitPrice) * i.quantity;
  }
  res.json(Object.entries(agg).map(([category, value]) => ({ category, value })));
});

export default router;
