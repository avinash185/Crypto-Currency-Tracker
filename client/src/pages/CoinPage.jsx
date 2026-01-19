import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCoin, getChart } from '../api';
import CoinDetail from '../components/CoinDetail';
import PriceChart from '../components/PriceChart';

const CoinPage = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState(1); // Default to 24h

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [coinData, chartDataRes] = await Promise.all([
          getCoin(id),
          getChart(id, days)
        ]);
        setCoin(coinData);
        setChartData(chartDataRes);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching coin details:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, [id, days]);

  return (
    <div className="coin-page" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginBottom: '20px', display: 'inline-block' }}>
        &larr; Back to Home
      </Link>
      {loading || !coin ? (
        <p style={{ textAlign: 'center' }}>Loading details...</p>
      ) : (
        <>
          <CoinDetail coin={coin} />
          <div style={{ margin: '20px 0', textAlign: 'center' }}>
            <button onClick={() => setDays(1)} style={buttonStyle(days === 1)}>24h</button>
            <button onClick={() => setDays(7)} style={buttonStyle(days === 7)}>7d</button>
            <button onClick={() => setDays(30)} style={buttonStyle(days === 30)}>30d</button>
          </div>
          <PriceChart chartData={chartData} />
        </>
      )}
    </div>
  );
};

const buttonStyle = (isActive) => ({
  padding: '8px 16px',
  margin: '0 5px',
  backgroundColor: isActive ? '#007bff' : '#f0f0f0',
  color: isActive ? '#fff' : '#333',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer'
});

export default CoinPage;
