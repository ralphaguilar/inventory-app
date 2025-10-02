import { Router } from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import { createItem, listItems, updateItem, deleteItem } from './items.controller.js';

const router = Router();
router.use(requireAuth);
router.get('/', listItems);
router.post('/', createItem);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);
export default router;
