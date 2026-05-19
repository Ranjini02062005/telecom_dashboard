const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    // Validate required fields
    const requiredFields = ['firstName','lastName','email','phone','streetAddress','city','state','postalCode','country','product','quantity','unitPrice','createdBy'];
    const missingFields = requiredFields.filter(f => !req.body[f]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({ 
        success: false, 
        message: `Missing required fields: ${missingFields.join(', ')}` 
      });
    }

    const order = new Order(req.body);
    const savedOrder = await order.save();
    console.log('✓ Order saved to DB:', savedOrder._id, savedOrder.orderId);
    res.status(201).json({ success: true, data: savedOrder });
  } catch (err) {
    console.error('Order creation error:', err.message);
    res.status(400).json({ success: false, message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updates = { ...req.body };
    updates.totalAmount = updates.quantity * updates.unitPrice;
    const order = await Order.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, data: order });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Order.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    console.log('✓ Order deleted from DB:', req.params.id);
    res.json({ success: true, message: 'Order deleted', data: deleted });
  } catch (err) {
    console.error('Delete error:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;