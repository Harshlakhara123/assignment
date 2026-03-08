import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { containerStyle, mobileMockupStyle, buttonBase } from '../styles';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const existingUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (email) existingUser.email = email;
    if (!existingUser.fullName) existingUser.fullName = 'Logged In User';
    localStorage.setItem('user', JSON.stringify(existingUser));
    navigate('/profile');
  };

  const labelStyle = { position: 'absolute', top: '-10px', left: '12px', backgroundColor: 'white', padding: '0 4px', fontSize: '13px', color: '#6C63FF' };

  return (
    <div style={containerStyle}>
      <div style={mobileMockupStyle}>
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box' }}>
          <div onClick={() => navigate(-1)} style={{ fontSize: '24px', marginBottom: '15px', cursor: 'pointer' }}>←</div>
          <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px', lineHeight: '1.2' }}>Sign in to your PopX account</h1>
          <p style={{ color: '#666', marginBottom: '25px', fontSize: '14px', lineHeight: '1.4' }}>Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit,</p>

          <div style={{ position: 'relative', marginBottom: '20px' }}>
            <label style={labelStyle}>Email Address*</label>
            <input
              style={{ width: '100%', padding: '14px', borderRadius: '8px', border: '1px solid #6C63FF', outline: 'none', boxSizing: 'border-box' }}
              placeholder="Enter email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div style={{ position: 'relative', marginBottom: 'auto' }}>
            <label style={{ ...labelStyle, color: '#666' }}>Password*</label>
            <input
              type="password"
              style={{ width: '100%', padding: '14px', borderRadius: '8px', border: '1px solid #CBCBCB', outline: 'none', boxSizing: 'border-box' }}
              placeholder="Enter password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <button onClick={handleLogin} style={{ ...buttonBase, backgroundColor: '#CBCBCB', color: '#1D2226' }}>Login</button>
        </div>
      </div>
    </div>
  );
}