import React from 'react';
import { Link } from 'react-router-dom';

const CoinCard = ({ coin }) => {
  return (
    <div className="coin-card" style={{
      border: '1px solid #eee',
      borderRadius: '8px',
      padding: '15px',
      margin: '10px',
      width: '250px',
      textAlign: 'center',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
      cursor: 'pointer'
    }}>
      <Link to={`/coins/${coin.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img src={coin.image} alt={coin.name} style={{ width: '50px', height: '50px' }} />
        <h3>{coin.name} ({coin.symbol.toUpperCase()})</h3>
        <p>Price: ${coin.current_price.toLocaleString()}</p>
        <p>Market Cap: ${coin.market_cap.toLocaleString()}</p>
        <p style={{ color: coin.price_change_percentage_24h >= 0 ? 'green' : 'red' }}>
          {coin.price_change_percentage_24h.toFixed(2)}%
        </p>
      </Link>
    </div>
  );
};

export default CoinCard;
