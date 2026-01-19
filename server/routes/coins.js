const express = require('express');
const router = express.Router();
const coingeckoService = require('../services/coingecko');

// GET /api/coins - Get list of top coins
router.get('/', async (req, res) => {
  try {
    const data = await coingeckoService.getCoins();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch coins' });
  }
});

// GET /api/coins/:id - Get specific coin details
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await coingeckoService.getCoin(id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: `Failed to fetch coin ${req.params.id}` });
  }
});

// GET /api/coins/:id/chart - Get coin chart data
router.get('/:id/chart', async (req, res) => {
  try {
    const { id } = req.params;
    const { days } = req.query; // e.g. ?days=1 or ?days=7
    const data = await coingeckoService.getChart(id, days);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: `Failed to fetch chart for ${req.params.id}` });
  }
});

module.exports = router;
