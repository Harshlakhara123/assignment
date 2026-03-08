import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { containerStyle, mobileMockupStyle, buttonBase } from '../styles';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [isAgency, setIsAgency] = useState('yes');
  const [formData, setFormData] = useState({
    'Full Name*': '',
    'Phone number*': '',
    'Email address*': '',
    'Password*': '',
    'Company name': ''
  });

  const handleRegister = () => {
    localStorage.setItem('user', JSON.stringify({
      fullName: formData['Full Name*'] || 'Default User',
      email: formData['Email address*'] || 'No Email',
      company: formData['Company name'] || 'None'
    }));
    navigate('/profile');
  };

  const inputContainer = { position: 'relative', marginBottom: '15px' };
  const labelStyle = { position: 'absolute', top: '-8px', left: '12px', backgroundColor: 'white', padding: '0 4px', fontSize: '12px', color: '#6C63FF', fontWeight: '500' };
  const inputStyle = { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #CBCBCB', boxSizing: 'border-box', fontSize: '14px', outline: 'none' };

  return (
    <div style={containerStyle}>
      <div style={mobileMockupStyle}>
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box' }}>
          <div style={{ fontSize: '24px', marginBottom: '10px', cursor: 'pointer' }} onClick={() => navigate(-1)}>←</div>
          <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '20px', lineHeight: '1.2' }}>Create your PopX account</h1>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {['Full Name*', 'Phone number*', 'Email address*', 'Password*', 'Company name'].map((label, idx) => (
              <div key={idx} style={inputContainer}>
                <label style={labelStyle}>{label}</label>
                <input
                  style={inputStyle}
                  value={formData[label]}
                  onChange={e => setFormData({ ...formData, [label]: e.target.value })}
                  placeholder={label.replace('*', '')}
                  type={label === 'Password*' ? 'password' : 'text'}
                />
              </div>
            ))}

            <div style={{ marginTop: 'auto', marginBottom: '15px' }}>
              <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px' }}>Are you an Agency?*</p>
              <div style={{ display: 'flex', gap: '20px' }}>
                {['yes', 'no'].map((opt) => (
                  <div key={opt} onClick={() => setIsAgency(opt)} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                    <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: `2px solid ${isAgency === opt ? '#6C63FF' : '#CBCBCB'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '8px' }}>
                      {isAgency === opt && <div style={{ width: '100%', height: '100%', borderRadius: '50%', backgroundColor: '#6C63FF', transform: 'scale(0.5)' }} />}
                    </div>
                    <span style={{ textTransform: 'capitalize', fontSize: '14px' }}>{opt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button onClick={handleRegister} style={{ ...buttonBase, backgroundColor: '#6C63FF', color: 'white', padding: '14px' }}>Create Account</button>
        </div>
      </div>
    </div>
  );
}
