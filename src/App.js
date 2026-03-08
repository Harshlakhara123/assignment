import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import RegisterPage from './register/page';
import LoginPage from './login/page';
import ProfilePage from './profile/page';
import { containerStyle, mobileMockupStyle, buttonBase } from './styles';

function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <div style={containerStyle}>
      <div style={mobileMockupStyle}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '20px', boxSizing: 'border-box' }}>
          <div style={{ marginBottom: '15px' }}>
            <h1 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 8px 0', lineHeight: '1.2' }}>Welcome to PopX</h1>
            <p style={{ color: '#666', fontSize: '14px', margin: 0, lineHeight: '1.4' }}>Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit,</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '15px' }}>
            <button
              onClick={() => navigate('/register')}
              style={{ ...buttonBase, backgroundColor: '#6C63FF', color: 'white' }}
            >
              Create Account
            </button>
            <button
              onClick={() => navigate('/login')}
              style={{ ...buttonBase, backgroundColor: '#CEBAFB', color: '#1D2226' }}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </Router>
  );
}