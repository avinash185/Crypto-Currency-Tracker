import React from 'react';
import CoinRow from './CoinRow';

const CoinList = ({ coins }) => {
  if (!coins || coins.length === 0) {
    return <p style={{ textAlign: 'center', marginTop: '20px' }}>No coins found.</p>;
  }

  return (
    <div className="coin-list-container" style={{ width: '90%', maxWidth: '1000px', margin: '20px auto' }}>
      <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 10px' }}>
        <thead>
          <tr style={{ 
            backgroundColor: 'white', 
            color: 'black', 
            height: '50px',
            borderRadius: '10px'
          }}>
            {/* Rounding the corners of the header row requires applying radius to first and last th or using a div wrapper. 
                Common trick: border-radius on th:first-child and th:last-child.
            */}
            <th style={{ padding: '10px', textAlign: 'left', borderTopLeftRadius: '10px', borderBottomLeftRadius: '10px', paddingLeft: '20px' }}>Asset</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Name</th>
            <th style={{ padding: '10px', textAlign: 'right' }}>Price</th>
            <th style={{ padding: '10px', textAlign: 'right' }}>24h Change</th>
            <th style={{ padding: '10px', textAlign: 'right' }}>24h High</th>
            <th style={{ padding: '10px', textAlign: 'right' }}>24h Low</th>
            <th style={{ padding: '10px', textAlign: 'center', borderTopRightRadius: '10px', borderBottomRightRadius: '10px' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {coins.map(coin => (
            <CoinRow key={coin.id} coin={coin} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CoinList;
