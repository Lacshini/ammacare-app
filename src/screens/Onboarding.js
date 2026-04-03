import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const styles = {
  screen: {
    minHeight: '100vh',
    background: 'linear-gradient(160deg, #fff0f4 0%, #fdf6f0 50%, #e8f8f5 100%)',
    display: 'flex', flexDirection: 'column',
    padding: '0',
    position: 'relative', overflow: 'hidden',
  },
  topBlob: {
    position: 'absolute', top: -120, right: -80,
    width: 300, height: 300,
    background: 'radial-gradient(circle, rgba(232,86,122,0.18) 0%, transparent 70%)',
    borderRadius: '50%',
  },
  bottomBlob: {
    position: 'absolute', bottom: -100, left: -80,
    width: 280, height: 280,
    background: 'radial-gradient(circle, rgba(26,140,122,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
  content: {
    flex: 1, display: 'flex', flexDirection: 'column',
    justifyContent: 'center', padding: '2rem',
    position: 'relative', zIndex: 2,
  },
  logoArea: { textAlign: 'center', marginBottom: '2.5rem' },
  logoIcon: { fontSize: '4rem', marginBottom: '0.5rem', display: 'block', animation: 'pulse 2s ease-in-out infinite' },
  logoText: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '2.4rem', fontWeight: 900,
    color: '#c03060', display: 'block',
  },
  logoSub: { fontSize: '0.9rem', color: '#7a4a5a', marginTop: '0.3rem', display: 'block' },
  card: {
    background: 'white', borderRadius: 24,
    padding: '2rem', boxShadow: '0 8px 40px rgba(232,86,122,0.1)',
    border: '1px solid rgba(232,86,122,0.08)',
  },
  langRow: {
    display: 'flex', gap: '0.6rem', marginBottom: '1.5rem',
  },
  langBtn: (active) => ({
    flex: 1, padding: '0.6rem',
    borderRadius: 12, border: '2px solid',
    borderColor: active ? '#e8567a' : '#e0d0d5',
    background: active ? '#ffeef3' : 'white',
    color: active ? '#c03060' : '#7a4a5a',
    fontWeight: 600, fontSize: '0.9rem',
    cursor: 'pointer', transition: 'all 0.2s',
  }),
  label: {
    fontSize: '0.8rem', fontWeight: 700,
    color: '#7a4a5a', textTransform: 'uppercase',
    letterSpacing: '0.5px', marginBottom: '0.5rem',
    display: 'block',
  },
  input: {
    width: '100%', padding: '0.9rem 1rem',
    borderRadius: 14, border: '2px solid #f0dde2',
    fontSize: '1rem', color: '#1a0a12',
    outline: 'none', marginBottom: '1rem',
    background: '#fffbfc',
    fontFamily: "'DM Sans', sans-serif",
    transition: 'border-color 0.2s',
  },
  select: {
    width: '100%', padding: '0.9rem 1rem',
    borderRadius: 14, border: '2px solid #f0dde2',
    fontSize: '1rem', color: '#1a0a12',
    outline: 'none', marginBottom: '1.5rem',
    background: '#fffbfc',
    fontFamily: "'DM Sans', sans-serif",
    appearance: 'none',
  },
  btn: {
    width: '100%', padding: '1rem',
    borderRadius: 50, border: 'none',
    background: 'linear-gradient(135deg, #e8567a, #c03060)',
    color: 'white', fontSize: '1rem', fontWeight: 700,
    cursor: 'pointer', letterSpacing: '0.3px',
    boxShadow: '0 8px 24px rgba(232,86,122,0.35)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  badge: {
    textAlign: 'center', marginTop: '1.5rem',
    fontSize: '0.78rem', color: '#7a4a5a',
  },
  features: {
    display: 'flex', justifyContent: 'space-around',
    marginTop: '2rem',
  },
  featureItem: { textAlign: 'center' },
  featureIcon: { fontSize: '1.5rem', display: 'block', marginBottom: '0.3rem' },
  featureLabel: { fontSize: '0.7rem', color: '#7a4a5a', fontWeight: 600 },
};

const content = {
  en: { greeting: 'Your AI Maternal Health Companion', name: 'Your Name', week: 'Pregnancy Week', cta: 'Get Started', sub: 'Free · Tamil & English · Works Offline' },
  ta: { greeting: 'உங்கள் AI தாய்மை சுகாதார தோழன்', name: 'உங்கள் பெயர்', week: 'கர்ப்ப வாரம்', cta: 'தொடங்குங்கள்', sub: 'இலவசம் · தமிழ் & ஆங்கிலம்' },
};

export default function Onboarding() {
  const [lang, setLang] = useState('en');
  const [name, setName] = useState('');
  const [week, setWeek] = useState('');
  const navigate = useNavigate();
  const t = content[lang];

  const handleStart = () => {
    if (!name || !week) return;
    localStorage.setItem('ac_name', name);
    localStorage.setItem('ac_week', week);
    localStorage.setItem('ac_lang', lang);
    navigate('/dashboard');
  };

  return (
    <div style={styles.screen}>
      <div style={styles.topBlob} />
      <div style={styles.bottomBlob} />
      <div style={styles.content}>
        <div style={styles.logoArea} className="fade-up">
          <span style={styles.logoIcon}>🌸</span>
          <span style={styles.logoText}>AmmaCare AI</span>
          <span style={styles.logoSub}>{t.greeting}</span>
        </div>

        <div style={styles.card} className="fade-up-1">
          <div style={styles.langRow}>
            <button style={styles.langBtn(lang==='en')} onClick={() => setLang('en')}>English</button>
            <button style={styles.langBtn(lang==='ta')} onClick={() => setLang('ta')}>தமிழ்</button>
          </div>

          <label style={styles.label}>{lang==='en' ? 'Your Name' : 'பெயர்'}</label>
          <input
            style={styles.input}
            placeholder={t.name}
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <label style={styles.label}>{lang==='en' ? 'Pregnancy Week' : 'கர்ப்ப வாரம்'}</label>
          <select style={styles.select} value={week} onChange={e => setWeek(e.target.value)}>
            <option value="">-- {lang==='en' ? 'Select Week' : 'வாரம் தேர்ந்தெடு'} --</option>
            {Array.from({length:40},(_,i)=>(
              <option key={i+1} value={i+1}>{lang==='en' ? `Week ${i+1}` : `வாரம் ${i+1}`}</option>
            ))}
          </select>

          <button
            style={{...styles.btn, opacity: (!name||!week)?0.6:1}}
            onClick={handleStart}
          >
            {t.cta} →
          </button>
          <div style={styles.badge}>{t.sub}</div>
        </div>

        <div style={styles.features} className="fade-up-3">
          {[['🤰','Tracker'],['⚠️','Risk AI'],['🏥','PHC Finder'],['👩‍⚕️','ASHA']].map(([icon,label])=>(
            <div key={label} style={styles.featureItem}>
              <span style={styles.featureIcon}>{icon}</span>
              <span style={styles.featureLabel}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
