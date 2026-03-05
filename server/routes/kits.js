import { Router } from 'express';
import Kit from '../models/Kit.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// POST /api/kits - Authenticated users
router.post('/', authenticate, async (req, res) => {
  try {
    const kit = await Kit.create({ ...req.body, user: req.userId });
    res.status(201).json(kit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/kits - Get user's kits
router.get('/', authenticate, async (req, res) => {
  try {
    const kits = await Kit.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(kits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/kits/:id
router.get('/:id', authenticate, async (req, res) => {
  try {
    const kit = await Kit.findOne({ _id: req.params.id, user: req.userId });
    if (!kit) return res.status(404).json({ error: 'Kit not found' });
    res.json(kit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/kits/:id
router.put('/:id', authenticate, async (req, res) => {
  try {
    const kit = await Kit.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      req.body,
      { new: true, runValidators: true }
    );
    if (!kit) return res.status(404).json({ error: 'Kit not found' });
    res.json(kit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/kits/:id
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const kit = await Kit.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!kit) return res.status(404).json({ error: 'Kit not found' });
    res.json({ message: 'Kit deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
