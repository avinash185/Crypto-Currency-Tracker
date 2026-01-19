import React from 'react';

const CoinDetail = ({ coin }) => {
  if (!coin) return null;

  return (
    <div className="coin-detail" style={{ textAlign: 'center', marginBottom: '20px' }}>
      <img src={coin.image.large} alt={coin.name} style={{ width: '100px' }} />
      <h1>{coin.name} ({coin.symbol.toUpperCase()})</h1>
      <p dangerouslySetInnerHTML={{ __html: coin.description.en.split('. ')[0] + '.' }}></p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px' }}>
        <div>
          <h3>Current Price</h3>
          <p>${coin.market_data.current_price.usd.toLocaleString()}</p>
        </div>
        <div>
          <h3>Market Cap</h3>
          <p>${coin.market_data.market_cap.usd.toLocaleString()}</p>
        </div>
        <div>
          <h3>24h High</h3>
          <p>${coin.market_data.high_24h.usd.toLocaleString()}</p>
        </div>
        <div>
          <h3>24h Low</h3>
          <p>${coin.market_data.low_24h.usd.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default CoinDetail;
