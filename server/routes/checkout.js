import { Router } from 'express';
import Stripe from 'stripe';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { authenticate } from '../middleware/auth.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2025-05-28.basil' });
const router = Router();

// POST /api/checkout - Create Stripe checkout session
router.post('/', authenticate, async (req, res) => {
  try {
    const { items, boxName, boxPrice, teamSize } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'No items provided' });
    }

    const quantity = teamSize || 1;

    // Check inventory for each item
    for (const item of items) {
      if (item.productId) {
        const product = await Product.findById(item.productId);
        if (product && product.stock < item.qty * quantity) {
          return res.status(400).json({ error: `"${item.name}" has only ${product.stock} units in stock` });
        }
      }
    }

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

    // Calculate total
    let totalAmount = 0;
    if (boxName && boxPrice) totalAmount += boxPrice * quantity;
    for (const item of items) totalAmount += item.price * item.qty * quantity;

    const clientUrl = process.env.CLIENT_URL || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: `${clientUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${clientUrl}/checkout/cancel`,
    });

    // Create order record
    await Order.create({
      user: req.userId,
      items: items.map(i => ({ name: i.name, price: i.price, qty: i.qty, img: i.img })),
      boxName,
      boxPrice,
      teamSize: quantity,
      totalAmount,
      stripeSessionId: session.id,
      paymentStatus: 'pending',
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

    // Update order payment status
    const order = await Order.findOne({ stripeSessionId: req.params.id });
    if (order && order.paymentStatus !== 'paid' && session.payment_status === 'paid') {
      order.paymentStatus = 'paid';
      order.status = 'confirmed';
      await order.save();

      // Reduce inventory
      for (const item of order.items) {
        await Product.findOneAndUpdate(
          { name: item.name, stock: { $gte: item.qty * order.teamSize } },
          { $inc: { stock: -(item.qty * order.teamSize) } }
        );
      }
    }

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
