'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const EXERCISES = [
  { name: 'Hít thở sâu', instruction: 'Hít sâu qua mũi, thở ra chậm qua miệng', emoji: '🌬️', duration: 15 },
  { name: 'Xoay cổ tay', instruction: 'Xoay cổ tay theo chiều kim đồng hồ, sau đó ngược lại', emoji: '🤲', duration: 15 },
  { name: 'Xoay cổ', instruction: 'Nghiêng đầu sang trái, phải, trước, sau từ từ', emoji: '🙆', duration: 15 },
  { name: 'Xoay vai', instruction: 'Xoay vai tròn về phía trước, sau đó về phía sau', emoji: '💪', duration: 15 },
  { name: 'Nghỉ mắt', instruction: 'Nhắm mắt 5 giây, sau đó nhìn xa rồi gần xen kẽ', emoji: '👀', duration: 15 },
];

export default function BodyActivationPage() {
  const [phase, setPhase] = useState('idle');
  const [exIdx, setExIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const timerRef = useRef(null);
  const nextRef = useRef(null);

  const startGame = () => {
    setPhase('playing');
    setExIdx(0);
    startExercise(0);
  };

  const startExercise = (idx) => {
    if (idx >= EXERCISES.length) { finishGame(); return; }
    setExIdx(idx);
    setTimeLeft(EXERCISES[idx].duration);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); return 0; }
        return t - 1;
      });
    }, 1000);
    clearTimeout(nextRef.current);
    nextRef.current = setTimeout(() => startExercise(idx + 1), EXERCISES[idx].duration * 1000);
  };

  const finishGame = () => {
    clearInterval(timerRef.current);
    clearTimeout(nextRef.current);
    setPhase('finished');
    const xpEarned = 30;
    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('brainWarmupState') || '{"gameResults":[],"user":{"xp":0}}');
      saved.gameResults = saved.gameResults || [];
      saved.gameResults.push({ gameType: 'body-activation', gameName: 'Body Activation', score: 100, accuracy: 100, xpEarned, timestamp: Date.now() });
      saved.user = saved.user || { xp: 0 };
      saved.user.xp = (saved.user.xp || 0) + xpEarned;
      localStorage.setItem('brainWarmupState', JSON.stringify(saved));
    }
  };

  useEffect(() => () => { clearInterval(timerRef.current); clearTimeout(nextRef.current); }, []);

  const ex = EXERCISES[exIdx] || EXERCISES[0];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', padding: '48px 24px' }}>
      <div className="game-container">
        <div className="game-header">
          <Link href="/mode/physical" className="back-btn">← Physical Mode</Link>
          {phase === 'playing' && (
            <div className="game-score-bar">
              <div className="score-item"><span className="label">Bài tập</span> {exIdx + 1}/{EXERCISES.length}</div>
            </div>
          )}
        </div>
        <div className="game-area">
          {phase === 'idle' && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>🧘</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Breathing + Body Activation</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '400px' }}>5 bài tập kích hoạt cơ thể: hít thở, xoay cổ tay, cổ, vai, nghỉ mắt</p>
              <button onClick={startGame} className="btn btn-primary btn-large">Bắt đầu</button>
            </div>
          )}
          {phase === 'playing' && (
            <div className="body-exercise">
              <div className="exercise-animation" style={{ animation: 'float 2s ease-in-out infinite' }}>
                {ex.emoji}
              </div>
              <div className="exercise-name">{ex.name}</div>
              <div className="exercise-instruction">{ex.instruction}</div>
              <div className="exercise-timer">{timeLeft}</div>
              <div style={{ marginTop: '16px' }}>
                <div className="progress-bar" style={{ maxWidth: '300px', margin: '0 auto' }}>
                  <div className="fill" style={{ width: `${((ex.duration - timeLeft) / ex.duration) * 100}%` }} />
                </div>
              </div>
              <p style={{ marginTop: '16px', color: 'var(--text-tertiary)', fontSize: '12px' }}>
                Bài tập {exIdx + 1} / {EXERCISES.length}
              </p>
            </div>
          )}
          {phase === 'finished' && (
            <div className="game-finish">
              <div className="finish-icon">🧘</div>
              <h3>Body Activation Hoàn thành!</h3>
              <p className="finish-subtitle">Cơ thể đã sẵn sàng cho ngày làm việc!</p>
              <div className="finish-xp">+30 XP</div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
                <button onClick={startGame} className="btn btn-primary btn-large">Làm lại</button>
                <Link href="/mode/physical" className="btn btn-secondary btn-large">← Quay lại</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
