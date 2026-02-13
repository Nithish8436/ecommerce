const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Create order (simplified - no auth needed)
router.post('/', async (req, res) => {
  try {
    const { userId, orderItems, shippingAddress, totalPrice } = req.body;
    
    const order = new Order({
      user: userId,
      orderItems,
      shippingAddress,
      totalPrice
    });
    
    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;