import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const tabs = [
  { icon: '🏠', label: 'Home', path: '/dashboard' },
  { icon: '⚠️', label: 'Check', path: '/symptoms' },
  { icon: '🏥', label: 'PHC', path: '/phc' },
  { icon: '👩‍⚕️', label: 'ASHA', path: '/asha' },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: '50%',
      transform: 'translateX(-50%)',
      width: '100%', maxWidth: 420,
      background: 'white',
      borderTop: '1px solid rgba(232,86,122,0.12)',
      display: 'flex',
      padding: '0.6rem 0 0.8rem',
      zIndex: 100,
      boxShadow: '0 -8px 24px rgba(0,0,0,0.06)',
    }}>
      {tabs.map(tab => {
        const active = location.pathname === tab.path;
        return (
          <button key={tab.path} onClick={() => navigate(tab.path)} style={{
            flex: 1, background: 'none', border: 'none',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: '0.2rem',
            cursor: 'pointer', padding: '0.3rem 0',
            transition: 'transform 0.15s',
            transform: active ? 'translateY(-2px)' : 'none',
          }}>
            <span style={{ fontSize: '1.4rem', filter: active ? 'none' : 'grayscale(0.5) opacity(0.6)' }}>{tab.icon}</span>
            <span style={{
              fontSize: '0.65rem', fontWeight: active ? 700 : 500,
              color: active ? '#e8567a' : '#7a4a5a',
              fontFamily: "'DM Sans', sans-serif",
            }}>{tab.label}</span>
            {active && <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#e8567a' }} />}
          </button>
        );
      })}
    </div>
  );
}
