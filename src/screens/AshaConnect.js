import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';

const messages = [
  { from: 'asha', text: 'வணக்கம்! நீங்கள் எப்படி இருக்கிறீர்கள்? / Hello! How are you feeling today?', time: '9:00 AM' },
  { from: 'user', text: 'I have mild headache since morning', time: '9:05 AM' },
  { from: 'asha', text: 'Please rest and drink more water. If it continues, I will schedule a visit. Check your BP if possible. 🩺', time: '9:07 AM' },
  { from: 'user', text: 'Okay, thank you!', time: '9:08 AM' },
  { from: 'asha', text: 'Your next checkup is scheduled for Thursday. I will remind you! 📅', time: '9:09 AM' },
];

export default function AshaConnect() {
  const [activeTab, setActiveTab] = useState('profile');
  const [newMsg, setNewMsg] = useState('');
  const [chat, setChat] = useState(messages);
  const [sending, setSending] = useState(false);
  const lang = localStorage.getItem('ac_lang') || 'en';
  const name = localStorage.getItem('ac_name') || 'Amma';

  const sendMessage = () => {
    if (!newMsg.trim()) return;
    const userMsg = { from: 'user', text: newMsg, time: 'Now' };
    setChat(prev => [...prev, userMsg]);
    setNewMsg('');
    setSending(true);
    setTimeout(() => {
      const replies = [
        'I understand. Please stay hydrated and rest well. 💧',
        'Thank you for updating me. I will check on you tomorrow. 🌸',
        'Please monitor and inform me if symptoms worsen. 🩺',
        'Your health is my priority! Visit PHC if needed. 🏥',
      ];
      setChat(prev => [...prev, { from: 'asha', text: replies[Math.floor(Math.random()*replies.length)], time: 'Now' }]);
      setSending(false);
    }, 1500);
  };

  return (
    <div style={{ minHeight: '100vh', paddingBottom: 80, background: 'var(--cream)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #6a3d9a, #8e44ad)',
        padding: '3rem 1.5rem 1.5rem',
        borderRadius: '0 0 28px 28px',
      }}>
        <h2 style={{ color: 'white', fontFamily: "'Playfair Display',serif", fontSize: '1.4rem', fontWeight: 900 }}>
          {lang==='ta' ? 'ASHA தொடர்பு' : 'ASHA Connect'}
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem', marginTop: 4 }}>
          {lang==='ta' ? 'உங்கள் சுகாதார பணியாளர்' : 'Your dedicated health worker'}
        </p>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
          {['profile','chat','schedule'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: '0.4rem 1rem', borderRadius: 50, border: 'none',
              background: activeTab===tab ? 'white' : 'rgba(255,255,255,0.2)',
              color: activeTab===tab ? '#6a3d9a' : 'white',
              fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer',
              textTransform: 'capitalize', fontFamily: "'DM Sans',sans-serif",
            }}>{tab}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className="fade-up">
            <div style={{
              background: 'white', borderRadius: 20, padding: '1.5rem',
              boxShadow: '0 4px 16px rgba(0,0,0,0.06)', marginBottom: '1rem',
              textAlign: 'center',
            }}>
              <div style={{
                width: 80, height: 80, borderRadius: '50%',
                background: 'linear-gradient(135deg, #f9d0db, #e8567a)',
                margin: '0 auto 1rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '2.5rem',
              }}>👩‍⚕️</div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.3rem', fontWeight: 900 }}>Lakshmi Devi</h3>
              <p style={{ color: '#7a4a5a', fontSize: '0.85rem', marginTop: 4 }}>ASHA Worker · Sathyamangalam Block</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '0.8rem' }}>
                <span style={{ background: '#e0f5f1', color: '#1a8c7a', padding: '0.3rem 0.8rem', borderRadius: 50, fontSize: '0.72rem', fontWeight: 700 }}>
                  ✓ Certified ASHA
                </span>
                <span style={{ background: '#f5f0ff', color: '#6a3d9a', padding: '0.3rem 0.8rem', borderRadius: 50, fontSize: '0.72rem', fontWeight: 700 }}>
                  8 yrs experience
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem', marginBottom: '1rem' }}>
              {[
                { icon: '👩‍👧', label: lang==='ta'?'கவனிக்கும் தாய்மார்':'Mothers Caring', value: '47' },
                { icon: '📅', label: lang==='ta'?'இந்த மாதம் வருகைகள்':'Visits This Month', value: '23' },
                { icon: '⭐', label: lang==='ta'?'மதிப்பீடு':'Rating', value: '4.9/5' },
                { icon: '📞', label: lang==='ta'?'எப்போதும் கிடைக்கும்':'Available', value: '24/7' },
              ].map(stat => (
                <div key={stat.label} style={{
                  background: 'white', borderRadius: 16, padding: '1rem',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)', textAlign: 'center',
                }}>
                  <span style={{ fontSize: '1.5rem', display: 'block' }}>{stat.icon}</span>
                  <span style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontSize: '1.2rem', color: '#6a3d9a', display: 'block' }}>{stat.value}</span>
                  <span style={{ fontSize: '0.68rem', color: '#7a4a5a' }}>{stat.label}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.8rem' }}>
              <button onClick={() => setActiveTab('chat')} style={{
                flex: 1, padding: '1rem', borderRadius: 50, border: 'none',
                background: 'linear-gradient(135deg, #6a3d9a, #8e44ad)',
                color: 'white', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
              }}>💬 {lang==='ta'?'செய்தி அனுப்பு':'Message'}</button>
              <button style={{
                flex: 1, padding: '1rem', borderRadius: 50,
                background: 'white', color: '#1a8c7a',
                border: '2px solid #1a8c7a', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
              }}>📞 {lang==='ta'?'அழைக்கவும்':'Call'}</button>
            </div>
          </div>
        )}

        {/* CHAT TAB */}
        {activeTab === 'chat' && (
          <div className="fade-up" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '1rem', maxHeight: '50vh', overflowY: 'auto' }}>
              {chat.map((msg, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: msg.from==='user' ? 'flex-end' : 'flex-start' }}>
                  <div style={{
                    maxWidth: '80%', padding: '0.8rem 1rem', borderRadius: msg.from==='user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                    background: msg.from==='user' ? 'linear-gradient(135deg,#6a3d9a,#8e44ad)' : 'white',
                    color: msg.from==='user' ? 'white' : '#1a0a12',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    fontSize: '0.88rem', lineHeight: 1.5,
                  }}>
                    <p>{msg.text}</p>
                    <p style={{ fontSize: '0.65rem', opacity: 0.65, marginTop: 4, textAlign: 'right' }}>{msg.time}</p>
                  </div>
                </div>
              ))}
              {sending && (
                <div style={{ display: 'flex', gap: 4, padding: '0.8rem 1rem', background: 'white', borderRadius: '18px 18px 18px 4px', width: 'fit-content', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
                  {[0,1,2].map(i => <div key={i} style={{ width:6,height:6,borderRadius:'50%',background:'#7a4a5a',animation:`blink 1s ease ${i*0.2}s infinite` }} />)}
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
              <input
                value={newMsg} onChange={e => setNewMsg(e.target.value)}
                onKeyDown={e => e.key==='Enter' && sendMessage()}
                placeholder={lang==='ta'?'செய்தி தட்டச்சு செய்யவும்...':'Type a message...'}
                style={{
                  flex: 1, padding: '0.9rem 1rem', borderRadius: 50,
                  border: '2px solid #f0e4e8', outline: 'none',
                  fontSize: '0.9rem', fontFamily: "'DM Sans',sans-serif",
                }}
              />
              <button onClick={sendMessage} style={{
                width: 46, height: 46, borderRadius: '50%', border: 'none',
                background: 'linear-gradient(135deg,#6a3d9a,#8e44ad)',
                color: 'white', fontSize: '1.2rem', cursor: 'pointer',
              }}>➤</button>
            </div>
          </div>
        )}

        {/* SCHEDULE TAB */}
        {activeTab === 'schedule' && (
          <div className="fade-up">
            {[
              { date: 'Tomorrow', time: '10:00 AM', type: 'Routine Checkup', status: 'Confirmed', icon: '🩺' },
              { date: 'Next Tuesday', time: '2:00 PM', type: 'Blood Test (Hemoglobin)', status: 'Pending', icon: '🩸' },
              { date: 'Next Thursday', time: '11:00 AM', type: 'Gynaecologist Visit - Gobichettipalayam', status: 'Confirmed', icon: '👩‍⚕️' },
              { date: 'Week 32 (10 days)', time: 'TBD', type: 'Ultrasound Scan', status: 'Upcoming', icon: '🔬' },
            ].map((appt, i) => (
              <div key={i} style={{
                background: 'white', borderRadius: 18, padding: '1.2rem',
                marginBottom: '0.8rem', boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                display: 'flex', gap: '1rem', alignItems: 'center',
              }}>
                <div style={{
                  width: 50, height: 50, borderRadius: 14, flexShrink: 0,
                  background: '#f5f0ff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem',
                }}>{appt.icon}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, fontSize: '0.88rem' }}>{appt.type}</p>
                  <p style={{ fontSize: '0.75rem', color: '#7a4a5a', marginTop: 2 }}>{appt.date} · {appt.time}</p>
                </div>
                <span style={{
                  background: appt.status==='Confirmed' ? '#e8fdf0' : appt.status==='Pending' ? '#fff8e0' : '#f0f0ff',
                  color: appt.status==='Confirmed' ? '#2ecc71' : appt.status==='Pending' ? '#f0a500' : '#6a3d9a',
                  padding: '0.25rem 0.6rem', borderRadius: 50,
                  fontSize: '0.65rem', fontWeight: 700, flexShrink: 0,
                }}>{appt.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
