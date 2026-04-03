import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const weekTips = {
  1: "Folic acid intake is crucial now 🌿", 4: "Your baby is the size of a poppy seed 🌸",
  8: "Baby's heart is beating! ❤️", 12: "First trimester ending — you're doing great! 🎉",
  16: "Baby can hear your voice now 🎵", 20: "Halfway there! Anatomy scan time 🔬",
  24: "Baby responds to light and sound ✨", 28: "Third trimester begins! 🌟",
  32: "Baby's lungs are developing 💨", 36: "Almost ready! Baby is head-down likely 👶",
  40: "Full term! Your baby could come any day 🌈",
};

function getTip(week) {
  const keys = Object.keys(weekTips).map(Number).sort((a,b)=>a-b);
  let tip = weekTips[1];
  for (let k of keys) { if (week >= k) tip = weekTips[k]; }
  return tip;
}

function getTrimester(week) {
  if (week <= 13) return { name: '1st Trimester', color: '#e8567a' };
  if (week <= 27) return { name: '2nd Trimester', color: '#f0a500' };
  return { name: '3rd Trimester', color: '#1a8c7a' };
}

export default function Dashboard() {
  const navigate = useNavigate();
  const name = localStorage.getItem('ac_name') || 'Amma';
  const week = parseInt(localStorage.getItem('ac_week') || '20');
  const lang = localStorage.getItem('ac_lang') || 'en';
  const trimester = getTrimester(week);
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowAlert(true), 2000);
    return () => clearTimeout(t);
  }, []);

  const progress = (week / 40) * 100;
  const greeting = lang === 'ta' ? `வணக்கம், ${name}! 🌸` : `Hello, ${name}! 🌸`;

  return (
    <div style={{ minHeight: '100vh', paddingBottom: 80, background: 'var(--cream)' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #e8567a 0%, #c03060 100%)',
        padding: '3rem 1.5rem 2rem',
        borderRadius: '0 0 28px 28px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -60, right: -60,
          width: 200, height: 200,
          background: 'rgba(255,255,255,0.08)',
          borderRadius: '50%',
        }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 2 }}>
          <div>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', marginBottom: 4 }}>
              {lang==='ta' ? 'நல்வரவு' : 'Welcome back'}
            </p>
            <h2 style={{ color: 'white', fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', fontWeight: 900 }}>
              {greeting}
            </h2>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.2)',
            padding: '0.5rem 1rem', borderRadius: 50,
            color: 'white', fontSize: '0.8rem', fontWeight: 700,
          }}>
            Week {week}
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ marginTop: '1.5rem', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem' }}>{trimester.name}</span>
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem' }}>{week}/40 weeks</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.25)', borderRadius: 10, height: 8 }}>
            <div style={{
              width: `${progress}%`, height: '100%',
              background: 'white', borderRadius: 10,
              transition: 'width 1s ease',
              boxShadow: '0 2px 8px rgba(255,255,255,0.4)',
            }} />
          </div>
        </div>
      </div>

      <div style={{ padding: '1.5rem' }}>
        {/* Alert notification */}
        {showAlert && (
          <div className="fade-up" style={{
            background: 'linear-gradient(135deg, #fff8e1, #fff3cd)',
            border: '1px solid #ffc107',
            borderRadius: 16, padding: '1rem',
            marginBottom: '1rem',
            display: 'flex', gap: '0.8rem', alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: '1.4rem' }}>💡</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, fontSize: '0.88rem', color: '#7a5c00' }}>
                {lang==='ta' ? 'இன்றைய குறிப்பு' : "Today's Tip"}
              </p>
              <p style={{ fontSize: '0.82rem', color: '#7a5c00', marginTop: 2 }}>{getTip(week)}</p>
            </div>
            <button onClick={() => setShowAlert(false)} style={{ background: 'none', border: 'none', fontSize: '1rem', cursor: 'pointer', color: '#7a5c00' }}>✕</button>
          </div>
        )}

        {/* Health Status Card */}
        <div className="fade-up-1" style={{
          background: 'white', borderRadius: 20, padding: '1.2rem',
          marginBottom: '1rem', boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
        }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#7a4a5a', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 12 }}>
            {lang==='ta' ? 'உடல் நிலை' : 'Health Status'}
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-around' }}>
            {[
              { label: 'BP', value: 'Normal', icon: '💓', color: '#2ecc71' },
              { label: lang==='ta'?'இரும்பு':'Iron', value: 'Good', icon: '🩸', color: '#3498db' },
              { label: lang==='ta'?'சர்க்கரை':'Sugar', value: 'Normal', icon: '🧪', color: '#2ecc71' },
            ].map(item => (
              <div key={item.label} style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '1.8rem', display: 'block' }}>{item.icon}</span>
                <span style={{ fontSize: '0.7rem', color: '#7a4a5a', fontWeight: 600 }}>{item.label}</span>
                <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: item.color }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <p className="fade-up-2" style={{ fontSize: '0.8rem', fontWeight: 700, color: '#7a4a5a', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.8rem' }}>
          {lang==='ta' ? 'விரைவு செயல்கள்' : 'Quick Actions'}
        </p>
        <div className="fade-up-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem', marginBottom: '1rem' }}>
          {[
            { icon: '⚠️', title: lang==='ta'?'அறிகுறி சோதனை':'Symptom Check', sub: 'AI Risk Analysis', path: '/symptoms', bg: 'linear-gradient(135deg,#fff0f4,#ffd6e0)' },
            { icon: '🏥', title: lang==='ta'?'PHC கண்டுபிடி':'Find PHC', sub: 'Nearest Hospital', path: '/phc', bg: 'linear-gradient(135deg,#e8f8f5,#ccf0ea)' },
            { icon: '👩‍⚕️', title: lang==='ta'?'ASHA தொடர்பு':'ASHA Connect', sub: 'Your Health Worker', path: '/asha', bg: 'linear-gradient(135deg,#f0f0ff,#ddd8ff)' },
            { icon: '📅', title: lang==='ta'?'அடுத்த சோதனை':'Next Checkup', sub: `In ${3 + (week % 4)} days`, path: '/asha', bg: 'linear-gradient(135deg,#fff8e0,#ffeab0)' },
          ].map(item => (
            <button key={item.title} onClick={() => navigate(item.path)} style={{
              background: item.bg, borderRadius: 18, padding: '1rem',
              border: 'none', cursor: 'pointer', textAlign: 'left',
              transition: 'transform 0.2s',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            }}
            onMouseDown={e => e.currentTarget.style.transform='scale(0.97)'}
            onMouseUp={e => e.currentTarget.style.transform='scale(1)'}
            >
              <span style={{ fontSize: '1.8rem', display: 'block', marginBottom: 6 }}>{item.icon}</span>
              <p style={{ fontWeight: 700, fontSize: '0.85rem', color: '#1a0a12' }}>{item.title}</p>
              <p style={{ fontSize: '0.72rem', color: '#7a4a5a', marginTop: 2 }}>{item.sub}</p>
            </button>
          ))}
        </div>

        {/* Checklist */}
        <div className="fade-up-3" style={{
          background: 'white', borderRadius: 20, padding: '1.2rem',
          boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
        }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#7a4a5a', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 12 }}>
            {lang==='ta' ? 'இந்த வார பட்டியல்' : 'This Week\'s Checklist'}
          </p>
          {[
            { done: true, text: lang==='ta'?'இரும்புச் சத்து மாத்திரை':'Iron supplement taken' },
            { done: true, text: lang==='ta'?'3 லிட்டர் தண்ணீர்':'3 litres water intake' },
            { done: false, text: lang==='ta'?'BP சோதனை':'BP checkup due' },
            { done: false, text: lang==='ta'?'மருத்துவரை சந்திக்கவும்':'Doctor visit scheduled' },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '0.7rem',
              padding: '0.6rem 0',
              borderBottom: i < 3 ? '1px solid #f5edf0' : 'none',
            }}>
              <div style={{
                width: 22, height: 22, borderRadius: 6,
                background: item.done ? '#e8567a' : 'white',
                border: `2px solid ${item.done ? '#e8567a' : '#e0cdd2'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.7rem', color: 'white', fontWeight: 700, flexShrink: 0,
              }}>{item.done ? '✓' : ''}</div>
              <span style={{ fontSize: '0.85rem', color: item.done ? '#7a4a5a' : '#1a0a12', textDecoration: item.done ? 'line-through' : 'none' }}>
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
