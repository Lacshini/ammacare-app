import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';

const hospitals = [
  { name: 'Sathyamangalam PHC', dist: '0.8 km', type: 'Primary Health Centre', open: true, time: '24/7', beds: 12, specialist: 'Gynaecologist: Tue & Thu', icon: '🏥' },
  { name: 'Gobichettipalayam Govt Hospital', dist: '14 km', type: 'Government Hospital', open: true, time: '24/7', beds: 80, specialist: 'Full OBG Dept', icon: '🏨' },
  { name: 'Erode Medical College', dist: '28 km', type: 'Medical College Hospital', open: true, time: '24/7', beds: 300, specialist: 'NICU + PICU Available', icon: '🏫' },
  { name: 'Anthiyur Sub-District Hospital', dist: '18 km', type: 'Sub-District Hospital', open: true, time: '8AM-8PM', beds: 40, specialist: 'Gynaecologist: Mon-Sat', icon: '🏥' },
];

export default function PHCFinder() {
  const [selected, setSelected] = useState(null);
  const [booked, setBooked] = useState(null);
  const lang = localStorage.getItem('ac_lang') || 'en';

  return (
    <div style={{ minHeight: '100vh', paddingBottom: 80, background: 'var(--cream)' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #2d6a4f, #1a8c7a)',
        padding: '3rem 1.5rem 1.5rem',
        borderRadius: '0 0 28px 28px',
      }}>
        <h2 style={{ color: 'white', fontFamily: "'Playfair Display',serif", fontSize: '1.4rem', fontWeight: 900 }}>
          {lang==='ta' ? 'அருகில் உள்ள மருத்துவமனை' : 'Nearby Hospitals & PHCs'}
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem', marginTop: 4 }}>
          📍 {lang==='ta' ? 'சத்தியமங்கலம் அருகே' : 'Near Sathyamangalam, Erode District'}
        </p>
      </div>

      {/* Map placeholder */}
      <div style={{
        margin: '1.5rem 1.5rem 0',
        borderRadius: 20, overflow: 'hidden',
        height: 160,
        background: 'linear-gradient(135deg, #d4edda, #c3e6cb)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: 8,
        border: '2px dashed #2d6a4f',
        position: 'relative',
      }}>
        {/* Fake map pins */}
        {[{top:'40%',left:'30%',c:'#e8567a'},{top:'55%',left:'55%',c:'#1a8c7a'},{top:'35%',left:'65%',c:'#f0a500'},{top:'60%',left:'25%',c:'#1a8c7a'}].map((p,i)=>(
          <div key={i} style={{
            position:'absolute', top:p.top, left:p.left,
            width:16, height:16, borderRadius:'50% 50% 50% 0',
            background:p.c, transform:'rotate(-45deg)',
            boxShadow:`0 2px 6px ${p.c}60`,
          }}/>
        ))}
        <span style={{ fontSize: '2rem' }}>🗺️</span>
        <span style={{ fontSize: '0.8rem', color: '#2d6a4f', fontWeight: 600 }}>
          {lang==='ta' ? '4 மருத்துவமனைகள் கண்டுபிடிக்கப்பட்டன' : '4 Facilities Found Nearby'}
        </span>
      </div>

      <div style={{ padding: '1rem 1.5rem' }}>
        {booked && (
          <div className="fade-up" style={{
            background: '#e8fdf0', border: '2px solid #2ecc71',
            borderRadius: 16, padding: '1rem', marginBottom: '1rem',
            display: 'flex', gap: '0.8rem', alignItems: 'center',
          }}>
            <span style={{ fontSize: '1.5rem' }}>✅</span>
            <div>
              <p style={{ fontWeight: 700, color: '#1a6b3a', fontSize: '0.88rem' }}>
                {lang==='ta' ? 'நியமனம் பதிவு செய்யப்பட்டது!' : 'Appointment Booked!'}
              </p>
              <p style={{ fontSize: '0.78rem', color: '#2d8a4a' }}>{booked} · Tomorrow 10:00 AM</p>
            </div>
          </div>
        )}

        {hospitals.map((h, i) => (
          <div key={i} className={`fade-up-${i+1}`} style={{
            background: 'white', borderRadius: 18, padding: '1.2rem',
            marginBottom: '0.8rem',
            border: `2px solid ${selected===i ? '#1a8c7a' : 'transparent'}`,
            boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
            cursor: 'pointer', transition: 'all 0.2s',
          }} onClick={() => setSelected(selected===i ? null : i)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '2rem' }}>{h.icon}</span>
                <div>
                  <p style={{ fontWeight: 700, fontSize: '0.92rem', color: '#1a0a12' }}>{h.name}</p>
                  <p style={{ fontSize: '0.75rem', color: '#7a4a5a', marginTop: 2 }}>{h.type}</p>
                  <div style={{ display: 'flex', gap: '0.4rem', marginTop: 4 }}>
                    <span style={{
                      background: h.open ? '#e8fdf0' : '#fff0f0',
                      color: h.open ? '#2ecc71' : '#e74c3c',
                      padding: '0.15rem 0.5rem', borderRadius: 50,
                      fontSize: '0.65rem', fontWeight: 700,
                    }}>{h.open ? '● Open' : '● Closed'}</span>
                    <span style={{
                      background: '#e0f5f1', color: '#1a8c7a',
                      padding: '0.15rem 0.5rem', borderRadius: 50,
                      fontSize: '0.65rem', fontWeight: 700,
                    }}>{h.time}</span>
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontWeight: 900, color: '#1a8c7a', fontSize: '1rem' }}>{h.dist}</p>
                <p style={{ fontSize: '0.68rem', color: '#7a4a5a' }}>away</p>
              </div>
            </div>

            {selected === i && (
              <div className="fade-up" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #f0e4e8' }}>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
                  <span style={{ background: '#fff0f4', color: '#c03060', padding: '0.3rem 0.7rem', borderRadius: 50, fontSize: '0.72rem', fontWeight: 600 }}>
                    🛏 {h.beds} beds
                  </span>
                  <span style={{ background: '#e0f5f1', color: '#1a8c7a', padding: '0.3rem 0.7rem', borderRadius: 50, fontSize: '0.72rem', fontWeight: 600 }}>
                    👩‍⚕️ {h.specialist}
                  </span>
                </div>
                <button onClick={(e) => { e.stopPropagation(); setBooked(h.name); setSelected(null); }} style={{
                  width: '100%', padding: '0.8rem',
                  borderRadius: 50, border: 'none',
                  background: 'linear-gradient(135deg, #1a8c7a, #0d6b5c)',
                  color: 'white', fontWeight: 700, fontSize: '0.9rem',
                  cursor: 'pointer',
                }}>
                  {lang==='ta' ? '📅 நியமனம் பதிவு செய்' : '📅 Book Appointment'}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
      <BottomNav />
    </div>
  );
}
