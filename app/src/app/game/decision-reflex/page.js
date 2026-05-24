'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const SCENARIOS = [
  { icon: '🔴', label: 'Đèn đỏ', answer: 'stop' },
  { icon: '⚠️', label: 'Cảnh báo', answer: 'stop' },
  { icon: '🚧', label: 'Chướng ngại vật', answer: 'avoid' },
  { icon: '🟢', label: 'Đèn xanh', answer: 'continue' },
  { icon: '✅', label: 'An toàn', answer: 'continue' },
  { icon: '🔴', label: 'STOP!', answer: 'stop' },
  { icon: '🚨', label: 'Xe cứu thương', answer: 'stop' },
  { icon: '🪨', label: 'Đá rơi', answer: 'avoid' },
  { icon: '🟡', label: 'Đèn vàng', answer: 'stop' },
  { icon: '🏗️', label: 'Công trường', answer: 'avoid' },
  { icon: '🛣️', label: 'Đường thông', answer: 'continue' },
  { icon: '🐕', label: 'Thú chạy qua', answer: 'avoid' },
];

export default function DecisionReflexPage() {
  const [phase, setPhase] = useState('idle');
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [scenario, setScenario] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(3);
  const [totalRT, setTotalRT] = useState(0);
  const startRef = useRef(0);
  const timerRef = useRef(null);
  const TOTAL = 12;

  const startGame = () => {
    setPhase('playing');
    setRound(0);
    setScore(0);
    setCorrect(0);
    setTotalRT(0);
    nextScenario(0);
  };

  const nextScenario = (r) => {
    if (r >= TOTAL) { finishGame(); return; }
    const shuffled = [...SCENARIOS].sort(() => Math.random() - 0.5);
    setScenario(shuffled[r % shuffled.length]);
    setRound(r + 1);
    setFeedback(null);
    setSelected(null);
    setTimeLeft(3);
    startRef.current = Date.now();
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); handleTimeout(r); return 0; }
        return t - 1;
      });
    }, 1000);
  };

  const handleTimeout = (r) => {
    setFeedback('timeout');
    setTimeout(() => nextScenario(r + 1), 800);
  };

  const handleChoice = (choice) => {
    if (feedback || !scenario) return;
    clearInterval(timerRef.current);
    const rt = Date.now() - startRef.current;
    setTotalRT(p => p + rt);
    setSelected(choice);
    if (choice === scenario.answer) {
      setCorrect(p => p + 1);
      setScore(p => p + Math.max(5, 25 - Math.floor(rt / 200)));
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }
    setTimeout(() => nextScenario(round), 800);
  };

  const finishGame = () => {
    clearInterval(timerRef.current);
    setPhase('finished');
    const accuracy = TOTAL > 0 ? Math.round((correct / TOTAL) * 100) : 0;
    const xpEarned = 20 + Math.floor(accuracy / 5);
    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('brainWarmupState') || '{"gameResults":[],"user":{"xp":0}}');
      saved.gameResults = saved.gameResults || [];
      saved.gameResults.push({ gameType: 'decision-reflex', gameName: 'Decision Reflex', score, accuracy, xpEarned, timestamp: Date.now() });
      saved.user = saved.user || { xp: 0 };
      saved.user.xp = (saved.user.xp || 0) + xpEarned;
      localStorage.setItem('brainWarmupState', JSON.stringify(saved));
    }
  };

  useEffect(() => () => clearInterval(timerRef.current), []);
  const accuracy = TOTAL > 0 ? Math.round((correct / TOTAL) * 100) : 0;
  const avgRT = correct > 0 ? Math.round(totalRT / correct) : 0;
  const xpEarned = 20 + Math.floor(accuracy / 5);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', padding: '48px 24px' }}>
      <div className="game-container">
        <div className="game-header">
          <Link href="/mode/physical" className="back-btn">← Physical Mode</Link>
          {phase === 'playing' && (
            <div className="game-score-bar">
              <div className="score-item"><span className="label">Tình huống</span> {round}/{TOTAL}</div>
              <div className="score-item" style={{ color: timeLeft <= 1 ? 'var(--accent-red)' : undefined }}><span className="label">⏱</span> {timeLeft}s</div>
              <div className="score-item"><span className="label">Score</span> {score}</div>
            </div>
          )}
        </div>
        <div className="game-area">
          {phase === 'idle' && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>🚦</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Decision Reflex</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '400px' }}>Ra quyết định nhanh: STOP, AVOID hay CONTINUE? 3 giây mỗi tình huống!</p>
              <button onClick={startGame} className="btn btn-primary btn-large">Bắt đầu</button>
            </div>
          )}
          {phase === 'playing' && scenario && (
            <div style={{ textAlign: 'center', width: '100%' }}>
              <div className="decision-scenario">
                <div className="scenario-icon">{scenario.icon}</div>
                <div className="scenario-label">{scenario.label}</div>
              </div>
              {feedback && (
                <div style={{ fontSize: '20px', marginBottom: '16px', animation: 'fadeIn 0.3s' }}>
                  {feedback === 'correct' ? '✅ Đúng!' : feedback === 'wrong' ? `❌ Đáp án: ${scenario.answer.toUpperCase()}` : '⏰ Hết giờ!'}
                </div>
              )}
              <div className="decision-buttons">
                <button onClick={() => handleChoice('stop')} className={`decision-btn stop ${selected === 'stop' ? (scenario.answer === 'stop' ? 'correct' : 'wrong') : ''}`}>🛑 STOP</button>
                <button onClick={() => handleChoice('avoid')} className={`decision-btn avoid ${selected === 'avoid' ? (scenario.answer === 'avoid' ? 'correct' : 'wrong') : ''}`}>↩️ AVOID</button>
                <button onClick={() => handleChoice('continue')} className={`decision-btn continue ${selected === 'continue' ? (scenario.answer === 'continue' ? 'correct' : 'wrong') : ''}`}>▶️ CONTINUE</button>
              </div>
            </div>
          )}
          {phase === 'finished' && (
            <div className="game-finish">
              <div className="finish-icon">🚦</div>
              <h3>Decision Reflex Hoàn thành!</h3>
              <p className="finish-subtitle">Khả năng ra quyết định nhanh</p>
              <div className="finish-xp">+{xpEarned} XP</div>
              <div className="finish-stats">
                <div className="finish-stat"><div className="value">{score}</div><div className="label">Điểm</div></div>
                <div className="finish-stat"><div className="value">{correct}/{TOTAL}</div><div className="label">Đúng</div></div>
                <div className="finish-stat"><div className="value">{accuracy}%</div><div className="label">Chính xác</div></div>
                <div className="finish-stat"><div className="value">{avgRT}ms</div><div className="label">TB phản xạ</div></div>
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <button onClick={startGame} className="btn btn-primary btn-large">Chơi lại</button>
                <Link href="/mode/physical" className="btn btn-secondary btn-large">← Quay lại</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
