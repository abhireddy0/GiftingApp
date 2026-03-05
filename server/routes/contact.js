import { Router } from 'express';
import Contact from '../models/Contact.js';
import { authenticate, adminOnly } from '../middleware/auth.js';

const router = Router();

// POST /api/contact - Public
router.post('/', async (req, res) => {
  try {
    const { name, email, company, phone, subject, message } = req.body;
    const contact = await Contact.create({ name, email, company, phone, subject, message });
    res.status(201).json({ message: 'Message sent successfully', contact });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/contact - Admin only
router.get('/', authenticate, adminOnly, async (_req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/contact/:id/status - Admin only
router.patch('/:id/status', authenticate, adminOnly, async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!contact) return res.status(404).json({ error: 'Message not found' });
    res.json(contact);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
