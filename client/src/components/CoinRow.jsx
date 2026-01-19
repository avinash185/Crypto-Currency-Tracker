import React from 'react';
import { useNavigate } from 'react-router-dom';

const CoinRow = ({ coin }) => {
  const navigate = useNavigate();

  return (
    <tr 
      onClick={() => navigate(`/coins/${coin.id}`)} 
      style={{ 
        borderBottom: '1px solid #333', 
        cursor: 'pointer',
        height: '60px'
      }}
      className="coin-row"
    >
      <td style={{ padding: '10px', textAlign: 'left' }}>
        <img src={coin.image} alt={coin.name} style={{ width: '30px', height: '30px', verticalAlign: 'middle' }} />
      </td>
      <td style={{ padding: '10px', textAlign: 'left', fontWeight: 'bold' }}>
        {coin.name} <span style={{ color: '#888', fontSize: '0.9em', marginLeft: '5px' }}>{coin.symbol.toUpperCase()}</span>
      </td>
      <td style={{ padding: '10px', textAlign: 'right' }}>
        ${coin.current_price ? coin.current_price.toLocaleString() : 'N/A'}
      </td>
      <td style={{ 
        padding: '10px', 
        textAlign: 'right',
        color: (coin.price_change_percentage_24h || 0) >= 0 ? '#4caf50' : '#f44336' 
      }}>
        {coin.price_change_percentage_24h ? coin.price_change_percentage_24h.toFixed(2) : '0.00'}%
      </td>
      <td style={{ padding: '10px', textAlign: 'right' }}>
        ${coin.high_24h ? coin.high_24h.toLocaleString() : 'N/A'}
      </td>
      <td style={{ padding: '10px', textAlign: 'right' }}>
        ${coin.low_24h ? coin.low_24h.toLocaleString() : 'N/A'}
      </td>
      <td style={{ padding: '10px', textAlign: 'center' }}>
        <button 
          style={{ 
            padding: '5px 15px', 
            borderRadius: '20px', 
            border: 'none', 
            backgroundColor: '#fff', 
            color: '#000', 
            fontWeight: 'bold',
            cursor: 'pointer' 
          }}
        >
          View
        </button>
      </td>
    </tr>
  );
};

export default CoinRow;
