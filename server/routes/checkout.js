import { Router } from 'express';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2025-05-28.basil' });
const router = Router();

// POST /api/checkout - Create Stripe checkout session
router.post('/', async (req, res) => {
  try {
    const { items, boxName, boxPrice, teamSize } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'No items provided' });
    }

    const quantity = teamSize || 1;

    const line_items = [];

    // Add box if present
    if (boxName && boxPrice) {
      line_items.push({
        price_data: {
          currency: 'inr',
          product_data: { name: boxName },
          unit_amount: Math.round(boxPrice * 100),
        },
        quantity,
      });
    }

    // Add each item
    for (const item of items) {
      line_items.push({
        price_data: {
          currency: 'inr',
          product_data: { name: item.name },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.qty * quantity,
      });
    }

    const clientUrl = process.env.CLIENT_URL || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: `${clientUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${clientUrl}/checkout/cancel`,
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error('Stripe checkout error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/checkout/session/:id - Verify payment
router.get('/session/:id', async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.params.id);
    res.json({
      status: session.payment_status,
      customer_email: session.customer_details?.email,
      amount_total: session.amount_total,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
