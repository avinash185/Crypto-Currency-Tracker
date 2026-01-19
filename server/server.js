const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const coinsRoutes = require('./routes/coins');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api/coins', coinsRoutes);

// Health check
app.get('/', (req, res) => {
  res.send('Crypto Tracker API is running');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
