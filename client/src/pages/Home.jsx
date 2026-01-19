import React, { useState, useEffect } from 'react';
import { getCoins } from '../api';
import SearchBar from '../components/SearchBar';
import CoinList from '../components/CoinList';

const Home = () => {
  const [coins, setCoins] = useState([]);
  const [filteredCoins, setFilteredCoins] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchCoinsData = async () => {
    try {
      // Don't set loading to true on background refreshes to avoid UI flicker
      if (coins.length === 0) setLoading(true);
      
      const data = await getCoins();
      setCoins(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoinsData();
    const interval = setInterval(fetchCoinsData, 60000); // Poll every 60 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setFilteredCoins(
      coins.filter(coin =>
        coin.name.toLowerCase().includes(search.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, coins]);

  return (
    <div className="home-page" style={{ width: '100%', paddingBottom: '50px' }}>
      <h1 style={{ textAlign: 'center', margin: '40px 0 20px 0', fontSize: '3rem' }}>Cryptocurrency Price Tracker</h1>
      <SearchBar onSearch={setSearch} />
      {loading && coins.length === 0 ? (
        <p style={{ textAlign: 'center', marginTop: '20px' }}>Loading coins...</p>
      ) : (
        <CoinList coins={filteredCoins} />
      )}
    </div>
  );
};

export default Home;
