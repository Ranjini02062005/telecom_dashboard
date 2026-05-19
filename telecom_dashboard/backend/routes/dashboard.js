const express = require('express');
const router = express.Router();
const Dashboard = require('../models/Dashboard');

router.get('/', async (req, res) => {
  try {
    const dashboard = await Dashboard.findOne();
    res.json({ success: true, data: dashboard || null });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { widgets, layout } = req.body;
    let dashboard = await Dashboard.findOne();
    if (dashboard) {
      dashboard.widgets = widgets;
      dashboard.layout = layout;
      await dashboard.save();
    } else {
      dashboard = await Dashboard.create({ widgets, layout });
    }
    res.json({ success: true, data: dashboard });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;