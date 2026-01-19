const axios = require('axios');
const NodeCache = require('node-cache');

const cache = new NodeCache({ stdTTL: 60 }); // Cache for 60 seconds by default
const COINGECKO_API_URL = 'https://api.coingecko.com/api/v3';

const coingeckoService = {
  // Fetch top cryptocurrencies
  getCoins: async () => {
    const cacheKey = 'coins_markets';
    const cachedData = cache.get(cacheKey);

    if (cachedData) {
      return cachedData;
    }

    try {
      const response = await axios.get(`${COINGECKO_API_URL}/coins/markets`, {
        params: {
          vs_currency: 'usd',
          order: 'market_cap_desc',
          per_page: 100,
          page: 1,
          sparkline: false,
        },
      });
      
      cache.set(cacheKey, response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching coins from CoinGecko:', error.message);
      throw error;
    }
  },

  // Fetch specific coin details
  getCoin: async (id) => {
    const cacheKey = `coin_${id}`;
    const cachedData = cache.get(cacheKey);

    if (cachedData) {
      return cachedData;
    }

    try {
      const response = await axios.get(`${COINGECKO_API_URL}/coins/${id}`, {
        params: {
          localization: false,
          tickers: false,
          market_data: true,
          community_data: false,
          developer_data: false,
          sparkline: false,
        },
      });
      
      cache.set(cacheKey, response.data);
      return response.data;
    } catch (error) {
      console.error(`Error fetching coin ${id} from CoinGecko:`, error.message);
      throw error;
    }
  },

  // Fetch coin market chart data
  getChart: async (id, days) => {
    const cacheKey = `chart_${id}_${days || '1'}`;
    const cachedData = cache.get(cacheKey);

    if (cachedData) {
      return cachedData;
    }

    try {
      const response = await axios.get(`${COINGECKO_API_URL}/coins/${id}/market_chart`, {
        params: {
          vs_currency: 'usd',
          days: days || '1', // default to 24h (1 day)
        },
      });
      
      cache.set(cacheKey, response.data);
      return response.data;
    } catch (error) {
      console.error(`Error fetching chart for ${id} from CoinGecko:`, error.message);
      throw error;
    }
  }
};

module.exports = coingeckoService;
