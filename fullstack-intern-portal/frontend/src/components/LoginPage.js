import React from 'react';

function LoginPage({ onLogin }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: 'linear-gradient(to right, #0f2027, #203a43, #2c5364)',
      color: 'white',
      fontFamily: "'Poppins', sans-serif",
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '40px', marginBottom: '20px' }}>💻 Intern Portal</h1>
      <p style={{ fontSize: '18px', marginBottom: '40px' }}>
        Welcome, future full stack hero! 🚀
      </p>

      <button
        onClick={onLogin}
        style={{
          background: '#00c6ff',
          backgroundImage: 'linear-gradient(to right, #0072ff, #00c6ff)',
          border: 'none',
          padding: '14px 35px',
          fontSize: '18px',
          color: 'white',
          borderRadius: '30px',
          cursor: 'pointer',
          boxShadow: '0px 6px 15px rgba(0, 198, 255, 0.3)',
          transition: 'transform 0.2s ease-in-out',
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        Login
      </button>
    </div>
  );
}

export default LoginPage;
