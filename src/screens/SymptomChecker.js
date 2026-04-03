import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';

const questions = [
  { id: 'bp', q: 'Do you have headaches or blurred vision?', ta: 'தலைவலி அல்லது மங்கலான பார்வை இருக்கிறதா?', options: ['No','Sometimes','Yes, frequent'], risk: [0, 1, 3] },
  { id: 'swelling', q: 'Any swelling in hands, feet or face?', ta: 'கைகள், கால்கள் அல்லது முகம் வீக்கமா?', options: ['No','Mild','Severe'], risk: [0, 1, 3] },
  { id: 'movement', q: 'Baby movements in last 12 hours?', ta: 'கடந்த 12 மணி நேரத்தில் குழந்தை அசைவு?', options: ['Normal (10+)','Reduced','No movement'], risk: [0, 2, 4] },
  { id: 'bleeding', q: 'Any vaginal bleeding or spotting?', ta: 'கர்ப்பப்பை இரத்தப்போக்கு இருக்கிறதா?', options: ['No','Slight spotting','Yes, bleeding'], risk: [0, 2, 5] },
  { id: 'pain', q: 'Abdominal pain or cramping?', ta: 'வயிற்று வலி அல்லது வலிப்பு?', options: ['No','Mild','Severe'], risk: [0, 1, 4] },
];

function getResult(score) {
  if (score === 0) return { level: 'Low Risk', emoji: '✅', color: '#2ecc71', bg: '#e8fdf0', msg: 'Great! All vitals seem normal. Continue regular checkups and iron supplements.', ta: 'நல்லது! அனைத்தும் சாதாரணமாக தெரிகிறது. தொடர்ந்து சோதனைகளில் கலந்துகொள்ளவும்.' };
  if (score <= 4) return { level: 'Moderate Risk', emoji: '⚠️', color: '#f0a500', bg: '#fff8e0', msg: 'Some symptoms noted. Please consult your ASHA worker or visit a PHC within 48 hours.', ta: 'சில அறிகுறிகள் உள்ளன. 48 மணி நேரத்தில் PHC க்கு செல்லவும்.' };
  return { level: 'High Risk', emoji: '🚨', color: '#e8567a', bg: '#fff0f4', msg: 'Urgent! Please visit the nearest PHC or hospital immediately. Contact your ASHA worker now.', ta: 'அவசரம்! உடனடியாக மருத்துவமனைக்கு செல்லவும்.' };
}

export default function SymptomChecker() {
  const [step, setStep] = useState(0); // 0=intro, 1-5=questions, 6=result
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const lang = localStorage.getItem('ac_lang') || 'en';

  const totalScore = Object.values(answers).reduce((a,b)=>a+b,0);
  const result = getResult(totalScore);

  const handleAnswer = (idx) => setSelected(idx);

  const handleNext = () => {
    if (selected === null) return;
    const q = questions[step - 1];
    setAnswers(prev => ({ ...prev, [q.id]: q.risk[selected] }));
    setSelected(null);
    if (step === questions.length) {
      setLoading(true);
      setTimeout(() => { setLoading(false); setStep(6); }, 2200);
    } else {
      setStep(s => s + 1);
    }
  };

  const reset = () => { setStep(0); setAnswers({}); setSelected(null); };

  return (
    <div style={{ minHeight: '100vh', paddingBottom: 80, background: 'var(--cream)' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1a8c7a, #0d6b5c)',
        padding: '3rem 1.5rem 1.5rem',
        borderRadius: '0 0 28px 28px',
      }}>
        <h2 style={{ color: 'white', fontFamily: "'Playfair Display',serif", fontSize: '1.4rem', fontWeight: 900 }}>
          {lang==='ta' ? 'AI அறிகுறி சோதனை' : 'AI Symptom Check'}
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem', marginTop: 4 }}>
          {lang==='ta' ? 'உங்கள் ஆரோக்கியத்தை சோதியுங்கள்' : 'Powered by AmmaCare AI · 2 minutes'}
        </p>
        {step > 0 && step <= questions.length && (
          <div style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.72rem' }}>Question {step} of {questions.length}</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.25)', borderRadius: 10, height: 6 }}>
              <div style={{ width: `${(step/questions.length)*100}%`, height: '100%', background: 'white', borderRadius: 10, transition: 'width 0.4s ease' }} />
            </div>
          </div>
        )}
      </div>

      <div style={{ padding: '1.5rem' }}>
        {/* Intro */}
        {step === 0 && (
          <div className="fade-up">
            <div style={{ background: 'white', borderRadius: 20, padding: '2rem', marginBottom: '1rem', boxShadow: '0 4px 16px rgba(0,0,0,0.06)', textAlign: 'center' }}>
              <span style={{ fontSize: '4rem', display: 'block', marginBottom: '1rem' }}>🤖</span>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.3rem', marginBottom: '0.8rem' }}>
                {lang==='ta' ? 'AI ஆரோக்கிய சோதனை' : 'AI Health Assessment'}
              </h3>
              <p style={{ color: '#7a4a5a', fontSize: '0.9rem', lineHeight: 1.6 }}>
                {lang==='ta'
                  ? '5 எளிய கேள்விகளுக்கு பதிலளியுங்கள். நமது AI உங்கள் ஆரோக்கிய அபாயத்தை பகுப்பாய்வு செய்யும்.'
                  : 'Answer 5 simple questions. Our AI will analyze your health risk and give personalized guidance.'}
              </p>
            </div>
            <button onClick={() => setStep(1)} style={{
              width: '100%', padding: '1rem', borderRadius: 50,
              background: 'linear-gradient(135deg, #1a8c7a, #0d6b5c)',
              color: 'white', border: 'none', fontSize: '1rem',
              fontWeight: 700, cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(26,140,122,0.35)',
            }}>
              {lang==='ta' ? 'சோதனை தொடங்கு →' : 'Start Assessment →'}
            </button>
          </div>
        )}

        {/* Questions */}
        {step >= 1 && step <= questions.length && !loading && (
          <div className="fade-up">
            <div style={{ background: 'white', borderRadius: 20, padding: '1.5rem', marginBottom: '1rem', boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
              <p style={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.5, marginBottom: '1.5rem', color: '#1a0a12' }}>
                {lang==='ta' ? questions[step-1].ta : questions[step-1].q}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                {questions[step-1].options.map((opt, idx) => (
                  <button key={idx} onClick={() => handleAnswer(idx)} style={{
                    padding: '0.9rem 1rem', borderRadius: 14, textAlign: 'left',
                    border: `2px solid ${selected === idx ? '#1a8c7a' : '#f0e4e8'}`,
                    background: selected === idx ? '#e0f5f1' : 'white',
                    color: selected === idx ? '#0d6b5c' : '#1a0a12',
                    fontWeight: selected === idx ? 700 : 400,
                    cursor: 'pointer', fontSize: '0.92rem',
                    fontFamily: "'DM Sans', sans-serif",
                    transition: 'all 0.2s',
                  }}>
                    <span style={{ marginRight: 8 }}>{selected===idx ? '●' : '○'}</span>{opt}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={handleNext} disabled={selected===null} style={{
              width: '100%', padding: '1rem', borderRadius: 50,
              background: selected!==null ? 'linear-gradient(135deg,#1a8c7a,#0d6b5c)' : '#e0d0d5',
              color: 'white', border: 'none', fontSize: '1rem',
              fontWeight: 700, cursor: selected!==null ? 'pointer' : 'not-allowed',
            }}>
              {step === questions.length ? (lang==='ta'?'முடிவை பாரு →':'See Results →') : (lang==='ta'?'அடுத்தது →':'Next →')}
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="fade-up" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <div style={{
              width: 70, height: 70, borderRadius: '50%',
              border: '4px solid #f0e4e8',
              borderTop: '4px solid #1a8c7a',
              margin: '0 auto 1.5rem',
              animation: 'spin 1s linear infinite',
            }} />
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.2rem', marginBottom: '0.5rem' }}>
              {lang==='ta' ? 'AI பகுப்பாய்வு...' : 'AI Analyzing...'}
            </h3>
            <p style={{ color: '#7a4a5a', fontSize: '0.85rem' }}>
              {lang==='ta' ? 'உங்கள் அறிகுறிகளை சரிபார்க்கிறோம்' : 'Processing your symptoms with AmmaCare AI'}
            </p>
          </div>
        )}

        {/* Result */}
        {step === 6 && !loading && (
          <div className="fade-up">
            <div style={{
              background: result.bg, borderRadius: 20, padding: '2rem',
              marginBottom: '1rem', textAlign: 'center',
              border: `2px solid ${result.color}30`,
              boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
            }}>
              <span style={{ fontSize: '4rem', display: 'block', marginBottom: '0.8rem' }}>{result.emoji}</span>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', color: result.color, marginBottom: '0.8rem' }}>
                {result.level}
              </h3>
              <p style={{ color: '#1a0a12', fontSize: '0.9rem', lineHeight: 1.6 }}>
                {lang==='ta' ? result.ta : result.msg}
              </p>
              <div style={{
                display: 'inline-block', marginTop: '1rem',
                background: result.color, color: 'white',
                padding: '0.3rem 1rem', borderRadius: 50,
                fontSize: '0.8rem', fontWeight: 700,
              }}>
                Risk Score: {totalScore}/17
              </div>
            </div>
            <button onClick={reset} style={{
              width: '100%', padding: '1rem', borderRadius: 50,
              background: 'white', color: '#1a8c7a',
              border: '2px solid #1a8c7a', fontSize: '1rem',
              fontWeight: 700, cursor: 'pointer', marginBottom: '0.8rem',
            }}>
              {lang==='ta' ? 'மீண்டும் சோதிக்கவும்' : 'Check Again'}
            </button>
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
