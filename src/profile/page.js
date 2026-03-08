import React from 'react';
import { useNavigate } from 'react-router-dom';
import { containerStyle, mobileMockupStyle } from '../styles';

export default function ProfilePage() {
  const navigate = useNavigate();
  const rowStyle = { marginBottom: '15px' };
  const valStyle = { fontSize: '15px', fontWeight: '500', color: '#1D2226', margin: 0 };
  const lblStyle = { fontSize: '12px', color: '#999', marginBottom: '4px', display: 'block' };

  const user = JSON.parse(localStorage.getItem('user') || '{"fullName": "Marry Doe", "email": "Marry@Gmail.Com", "company": "Marry Doe"}');
  const avatarName = user.fullName.split(' ').join('+');

  return (
    <div style={containerStyle}>
      <div style={mobileMockupStyle}>
        <div style={{ padding: '15px 20px', borderBottom: '1px dashed #eee', display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          <div onClick={() => navigate(-1)} style={{ fontSize: '24px', cursor: 'pointer', marginRight: '15px' }}>←</div>
          <div style={{ fontSize: '16px', fontWeight: '600' }}>Account Settings</div>
        </div>
        <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px', flexShrink: 0 }}>
          <img src={`https://ui-avatars.com/api/?name=${avatarName}&background=DBEEFF`} style={{ width: '70px', height: '70px', borderRadius: '50%' }} alt="pfp" />
          <div>
            <h2 style={{ margin: 0, fontSize: '16px' }}>{user.fullName}</h2>
            <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>{user.email}</p>
          </div>
        </div>
        <div style={{ padding: '0 20px', flex: 1, overflowY: 'auto' }}>
          <div style={rowStyle}><label style={lblStyle}>Full Name</label><p style={valStyle}>{user.fullName}</p></div>
          <div style={rowStyle}><label style={lblStyle}>Email ID</label><p style={valStyle}>{user.email}</p></div>
          <div style={rowStyle}><label style={lblStyle}>Company Name</label><p style={valStyle}>{user.company}</p></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '15px 0', borderTop: '1px dashed #eee', flexShrink: 0 }}>
          <div onClick={() => navigate('/')} style={{ width: '50px', height: '50px', backgroundColor: '#6C63FF', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', cursor: 'pointer' }}>🏠</div>
        </div>
      </div>
    </div>
  );
}