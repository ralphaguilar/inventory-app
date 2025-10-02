import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();
const itemSchema = z.object({
  name: z.string().min(1),
  sku: z.string().min(1),
  category: z.string().optional(),
  quantity: z.number().int().nonnegative(),
  unitPrice: z.number().nonnegative(),
  reorderLevel: z.number().int().nonnegative().default(10),
});

export async function listItems(_req, res) {
  const items = await prisma.item.findMany({ orderBy: { id: 'desc' } });
  res.json(items);
}

export async function createItem(req, res) {
  try {
    const data = itemSchema.parse(req.body);
    const item = await prisma.item.create({ data: { ...data, createdById: req.user.sub } });
    await prisma.auditLog.create({ data: { userId: req.user.sub, action: 'CREATE_ITEM', details: item.sku } });
    res.status(201).json(item);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function updateItem(req, res) {
  try {
    const id = Number(req.params.id);
    const data = itemSchema.partial().parse(req.body);
    const item = await prisma.item.update({ where: { id }, data });
    await prisma.auditLog.create({ data: { userId: req.user.sub, action: 'UPDATE_ITEM', details: String(id) } });
    res.json(item);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function deleteItem(req, res) {
  try {
    const id = Number(req.params.id);
    await prisma.item.delete({ where: { id } });
    await prisma.auditLog.create({ data: { userId: req.user.sub, action: 'DELETE_ITEM', details: String(id) } });
    res.status(204).end();
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
