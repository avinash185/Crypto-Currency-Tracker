import React from 'react';

const SearchBar = ({ onSearch }) => {
  return (
    <div className="search-bar-container" style={{ margin: '20px 0', textAlign: 'center', width: '100%', display: 'flex', justifyContent: 'center' }}>
      <input
        type="text"
        placeholder="Search for any cryptocurrency..."
        onChange={(e) => onSearch(e.target.value)}
        style={{
          padding: '12px 20px',
          width: '500px',
          maxWidth: '90%',
          fontSize: '16px',
          borderRadius: '30px',
          border: '1px solid #555',
          backgroundColor: '#3a3a3a',
          color: 'white',
          outline: 'none'
        }}
      />
    </div>
  );
};

export default SearchBar;
