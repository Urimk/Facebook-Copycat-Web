import React from 'react';

function ShareScreen({ onClose }) {
  return (
    <div className="share-menu" style={{ backgroundColor: '#fefefe', border: '1px solid #ddd', borderRadius: '5px', padding: '10px', marginBottom: '10px' }}>
      <h2>Share Options</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        <li style={{ marginBottom: '10px' }}>Share on Facebook</li>
        <li style={{ marginBottom: '10px' }}>Share on Twitter</li>
        <li style={{ marginBottom: '10px' }}>Share via Email</li>
      </ul>
      <button onClick={onClose} style={{ backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '3px', padding: '5px 10px', cursor: 'pointer' }}>Close</button>
    </div>
  );
}

export default ShareScreen;
