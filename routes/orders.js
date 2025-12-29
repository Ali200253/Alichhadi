const express = require('express');
const { body, validationResult } = require('express-validator');
const { Order } = require('../models');

const router = express.Router();

// Create order
router.post('/',
  body('item').notEmpty(),
  body('quantity').isInt({ min: 1 }),
  body('price').isFloat({ min: 0 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
  const { item, quantity, price, userId } = req.body;
  // userId is optional when authentication is disabled
  const order = await Order.create({ item, quantity, price, userId: userId || null });
      return res.status(201).json(order);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

// List orders (public)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.findAll();
    return res.json(orders);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Get single order
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findOne({ where: { id: req.params.id } });
    if (!order) return res.status(404).json({ message: 'Not found' });
    return res.json(order);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Update order
router.put('/:id', async (req, res) => {
  try {
    const order = await Order.findOne({ where: { id: req.params.id } });
    if (!order) return res.status(404).json({ message: 'Not found' });

    const { item, quantity, price } = req.body;
    await order.update({ item: item ?? order.item, quantity: quantity ?? order.quantity, price: price ?? order.price });
    return res.json(order);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Delete order
router.delete('/:id', async (req, res) => {
  try {
    const order = await Order.findOne({ where: { id: req.params.id } });
    if (!order) return res.status(404).json({ message: 'Not found' });
    await order.destroy();
    return res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
