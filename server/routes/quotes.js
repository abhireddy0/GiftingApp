import { Router } from 'express';
import Quote from '../models/Quote.js';
import { authenticate, adminOnly } from '../middleware/auth.js';

const router = Router();

// POST /api/quotes - Public (anyone can request a quote)
router.post('/', async (req, res) => {
  try {
    const { name, email, company, phone, productType, quantity, budget, message } = req.body;
    const quote = await Quote.create({ name, email, company, phone, productType, quantity, budget, message });
    res.status(201).json({ message: 'Quote request submitted successfully', quote });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/quotes - Admin only
router.get('/', authenticate, adminOnly, async (_req, res) => {
  try {
    const quotes = await Quote.find().sort({ createdAt: -1 });
    res.json(quotes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/quotes/:id/status - Admin only
router.patch('/:id/status', authenticate, adminOnly, async (req, res) => {
  try {
    const quote = await Quote.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!quote) return res.status(404).json({ error: 'Quote not found' });
    res.json(quote);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
