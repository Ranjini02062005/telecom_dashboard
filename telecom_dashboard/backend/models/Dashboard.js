const mongoose = require('mongoose');

const dashboardSchema = new mongoose.Schema(
  {
    name:    { type: String, default: 'My Dashboard' },
    widgets: [{ type: mongoose.Schema.Types.Mixed }],
    layout:  [{ type: mongoose.Schema.Types.Mixed }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Dashboard', dashboardSchema);