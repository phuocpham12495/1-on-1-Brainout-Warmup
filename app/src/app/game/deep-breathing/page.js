'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const PHASES = [
  { name: 'Hít vào', duration: 4000, cls: 'inhale', emoji: '🌬️' },
  { name: 'Giữ', duration: 4000, cls: 'hold', emoji: '⏸️' },
  { name: 'Thở ra', duration: 6000, cls: 'exhale', emoji: '💨' },
];

export default function DeepBreathingPage() {
  const [phase, setPhase] = useState('idle');
  const [cycle, setCycle] = useState(0);
  const [breathPhase, setBreathPhase] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const timerRef = useRef(null);
  const phaseRef = useRef(null);
  const TOTAL_CYCLES = 4;

  const startGame = () => {
    setPhase('playing');
    setCycle(0);
    runCycle(0, 0);
  };

  const runCycle = (c, bp) => {
    if (c >= TOTAL_CYCLES) { finishGame(); return; }
    if (bp >= PHASES.length) { setCycle(c + 1); runCycle(c + 1, 0); return; }
    setCycle(c);
    setBreathPhase(bp);
    const dur = PHASES[bp].duration;
    setTimeLeft(Math.ceil(dur / 1000));
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timerRef.current); return 0; } return t - 1; });
    }, 1000);
    clearTimeout(phaseRef.current);
    phaseRef.current = setTimeout(() => runCycle(c, bp + 1), dur);
  };

  const finishGame = () => {
    clearInterval(timerRef.current);
    clearTimeout(phaseRef.current);
    setPhase('finished');
    const xpEarned = 30;
    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('brainWarmupState') || '{"gameResults":[],"user":{"xp":0}}');
      saved.gameResults = saved.gameResults || [];
      saved.gameResults.push({ gameType: 'deep-breathing', gameName: 'Deep Focus Breathing', score: 100, accuracy: 100, xpEarned, timestamp: Date.now() });
      saved.user = saved.user || { xp: 0 };
      saved.user.xp = (saved.user.xp || 0) + xpEarned;
      localStorage.setItem('brainWarmupState', JSON.stringify(saved));
    }
  };

  useEffect(() => () => { clearInterval(timerRef.current); clearTimeout(phaseRef.current); }, []);

  const currentPhase = PHASES[breathPhase] || PHASES[0];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', padding: '48px 24px' }}>
      <div className="game-container">
        <div className="game-header">
          <Link href="/mode/cognitive" className="back-btn">← Cognitive Mode</Link>
          {phase === 'playing' && (
            <div className="game-score-bar">
              <div className="score-item"><span className="label">Chu kỳ</span> {cycle + 1}/{TOTAL_CYCLES}</div>
            </div>
          )}
        </div>
        <div className="game-area">
          {phase === 'idle' && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>🌬️</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Deep Focus Breathing</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '8px', maxWidth: '400px' }}>Hít thở sâu để chuyển sang trạng thái flow. 4 chu kỳ: Hít (4s) → Giữ (4s) → Thở (6s)</p>
              <button onClick={startGame} className="btn btn-primary btn-large">Bắt đầu</button>
            </div>
          )}
          {phase === 'playing' && (
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '14px' }}>Chu kỳ {cycle + 1} / {TOTAL_CYCLES}</p>
              <div className={`breathing-circle ${currentPhase.cls}`}>
                <div>
                  <div style={{ fontSize: '36px', marginBottom: '4px' }}>{currentPhase.emoji}</div>
                  <div>{currentPhase.name}</div>
                  <div style={{ fontSize: '32px', fontWeight: 800, marginTop: '4px' }}>{timeLeft}</div>
                </div>
              </div>
              <p style={{ marginTop: '24px', color: 'var(--text-tertiary)', fontSize: '13px' }}>
                {currentPhase.cls === 'inhale' ? 'Hít sâu qua mũi...' : currentPhase.cls === 'hold' ? 'Giữ hơi thở...' : 'Thở ra chậm qua miệng...'}
              </p>
            </div>
          )}
          {phase === 'finished' && (
            <div className="game-finish">
              <div className="finish-icon">🧘</div>
              <h3>Breathing Hoàn thành!</h3>
              <p className="finish-subtitle">Bạn đã sẵn sàng cho trạng thái flow</p>
              <div className="finish-xp">+30 XP</div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
                <button onClick={startGame} className="btn btn-primary btn-large">Làm lại</button>
                <Link href="/mode/cognitive" className="btn btn-secondary btn-large">← Quay lại</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
