const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
require('dotenv').config();

const app = express();

// ── CORS — allows React at localhost:3000 to call this server ──
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type'],
}));

app.use(express.json());

// ── Routes ──
app.use('/api/orders',    require('./routes/orders'));
app.use('/api/dashboard', require('./routes/dashboard'));

// ── Test route — open http://localhost:5000 to confirm server works ──
app.get('/', (req, res) => {
  res.json({ message: 'TelecomDash API is running!', status: 'ok' });
});

// ── Connect MongoDB and start server ──
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('');
    console.log('  MongoDB connected successfully!');
    console.log(`  Server running at http://localhost:${PORT}`);
    console.log(`  Test API at   http://localhost:${PORT}/api/orders`);
    console.log('');
    app.listen(PORT);
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });