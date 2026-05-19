const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    orderId:       { type: String, unique: true, sparse: true },
    firstName:     { type: String, required: true },
    lastName:      { type: String, required: true },
    email:         { type: String, required: true },
    phone:         { type: String, required: true },
    streetAddress: { type: String, required: true },
    city:          { type: String, required: true },
    state:         { type: String, required: true },
    postalCode:    { type: String, required: true },
    country:       { type: String, required: true },
    product:       { type: String, required: true },
    quantity:      { type: Number, required: true, min: 1, default: 1 },
    unitPrice:     { type: Number, required: true },
    totalAmount:   { type: Number },
    status:        { type: String, default: 'Pending' },
    createdBy:     { type: String, required: true },
  },
  { timestamps: true }
);

orderSchema.pre('save', async function () {
  if (!this.orderId) {
    try {
      // Find the highest existing orderId to avoid duplicates
      const lastOrder = await mongoose.model('Order').findOne({}).sort({ _id: -1 });
      let nextNum = 1;
      if (lastOrder && lastOrder.orderId) {
        const match = lastOrder.orderId.match(/\d+/);
        if (match) nextNum = parseInt(match[0]) + 1;
      }
      this.orderId = 'ORD-' + String(nextNum).padStart(4, '0');
    } catch (err) {
      console.error('Error generating orderId:', err.message);
    }
  }
  this.totalAmount = this.quantity * this.unitPrice;
});

module.exports = mongoose.model('Order', orderSchema);