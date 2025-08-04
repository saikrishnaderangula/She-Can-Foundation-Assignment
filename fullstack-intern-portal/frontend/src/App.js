import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import Leaderboard from './components/Leaderboard';

function App() {
  const [page, setPage] = useState('login');

  if (page === 'login') {
    return <LoginPage onLogin={() => setPage('dashboard')} />;
  }

  if (page === 'dashboard') {
    return (
      <div>
        <Dashboard />
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button onClick={() => setPage('leaderboard')} style={navButtonStyle}>View Leaderboard</button>
        </div>
      </div>
    );
  }

  if (page === 'leaderboard') {
    return (
      <div>
        <Leaderboard />
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button onClick={() => setPage('dashboard')} style={navButtonStyle}>Back to Dashboard</button>
        </div>
      </div>
    );
  }

  return null;
}

const navButtonStyle = {
  background: '#00aaff',
  color: 'white',
  padding: '10px 20px',
  borderRadius: '25px',
  fontSize: '16px',
  border: 'none',
  cursor: 'pointer',
  transition: '0.3s',
  boxShadow: '0px 4px 12px rgba(0,0,0,0.1)'
};

export default App;
