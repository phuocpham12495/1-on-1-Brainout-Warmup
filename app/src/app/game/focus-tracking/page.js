'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';

export default function FocusTrackingPage() {
  const [phase, setPhase] = useState('idle');
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [falseClicks, setFalseClicks] = useState(0);
  const [dotPos, setDotPos] = useState({ x: 50, y: 50 });
  const [isClickTime, setIsClickTime] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [clickStart, setClickStart] = useState(0);
  const [totalRT, setTotalRT] = useState(0);
  const timerRef = useRef(null);
  const moveRef = useRef(null);
  const TOTAL_ROUNDS = 12;

  const moveDot = useCallback(() => {
    setDotPos({ x: 10 + Math.random() * 80, y: 10 + Math.random() * 80 });
  }, []);

  const startGame = () => {
    setPhase('playing');
    setRound(0);
    setScore(0);
    setHits(0);
    setMisses(0);
    setFalseClicks(0);
    setTotalRT(0);
    setIsClickTime(false);
    setFeedback(null);
    startMoving(0);
  };

  const startMoving = (r) => {
    if (r >= TOTAL_ROUNDS) { endGame(); return; }
    setIsClickTime(false);
    setFeedback(null);
    moveRef.current = setInterval(() => moveDot(), 800);
    const delay = 2000 + Math.random() * 3000;
    timerRef.current = setTimeout(() => {
      clearInterval(moveRef.current);
      setIsClickTime(true);
      setClickStart(Date.now());
      // Auto-miss after 2s
      timerRef.current = setTimeout(() => {
        setMisses(p => p + 1);
        setFeedback('miss');
        setRound(r + 1);
        setTimeout(() => startMoving(r + 1), 800);
      }, 2000);
    }, delay);
  };

  const handleArenaClick = () => {
    if (phase !== 'playing') return;
    if (isClickTime) {
      clearTimeout(timerRef.current);
      const rt = Date.now() - clickStart;
      setTotalRT(p => p + rt);
      setHits(p => p + 1);
      setScore(p => p + Math.max(5, 30 - Math.floor(rt / 50)));
      setFeedback('hit');
      setIsClickTime(false);
      const nextR = round + 1;
      setRound(nextR);
      setTimeout(() => startMoving(nextR), 800);
    } else {
      setFalseClicks(p => p + 1);
      setFeedback('false');
      setTimeout(() => setFeedback(null), 500);
    }
  };

  const endGame = useCallback(() => {
    clearInterval(moveRef.current);
    clearTimeout(timerRef.current);
    setPhase('finished');
    const accuracy = TOTAL_ROUNDS > 0 ? Math.round((hits / TOTAL_ROUNDS) * 100) : 0;
    const xpEarned = 20 + Math.floor(accuracy / 5);
    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('brainWarmupState') || '{"gameResults":[],"user":{"xp":0}}');
      saved.gameResults = saved.gameResults || [];
      saved.gameResults.push({ gameType: 'focus-tracking', gameName: 'Focus Tracking', score, accuracy, xpEarned, timestamp: Date.now() });
      saved.user = saved.user || { xp: 0 };
      saved.user.xp = (saved.user.xp || 0) + xpEarned;
      localStorage.setItem('brainWarmupState', JSON.stringify(saved));
    }
  }, [hits, score]);

  useEffect(() => () => { clearInterval(moveRef.current); clearTimeout(timerRef.current); }, []);

  const accuracy = TOTAL_ROUNDS > 0 ? Math.round((hits / Math.max(1, hits + misses)) * 100) : 0;
  const avgRT = hits > 0 ? Math.round(totalRT / hits) : 0;
  const xpEarned = 20 + Math.floor(accuracy / 5);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', padding: '48px 24px' }}>
      <div className="game-container">
        <div className="game-header">
          <Link href="/mode/cognitive" className="back-btn">← Cognitive Mode</Link>
          {phase === 'playing' && (
            <div className="game-score-bar">
              <div className="score-item"><span className="label">Round</span> {round}/{TOTAL_ROUNDS}</div>
              <div className="score-item"><span className="label">Score</span> {score}</div>
            </div>
          )}
        </div>
        <div className="game-area" style={{ padding: 0, overflow: 'hidden' }}>
          {phase === 'idle' && (
            <div style={{ textAlign: 'center', padding: '48px' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>👁️</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Focus Tracking</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '400px' }}>Theo dõi chấm di chuyển. Click khi nó chuyển sang màu hồng!</p>
              <button onClick={startGame} className="btn btn-primary btn-large">Bắt đầu</button>
            </div>
          )}
          {phase === 'playing' && (
            <div className="focus-arena" onClick={handleArenaClick}>
              <div className={`focus-dot ${isClickTime ? 'click-now' : ''}`} style={{ left: `${dotPos.x}%`, top: `${dotPos.y}%`, transform: 'translate(-50%,-50%)' }} />
              {feedback === 'hit' && <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', fontSize: '48px', animation: 'fadeIn 0.3s' }}>✅</div>}
              {feedback === 'miss' && <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', fontSize: '48px', animation: 'fadeIn 0.3s' }}>⏰</div>}
              {feedback === 'false' && <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', fontSize: '32px', color: 'var(--accent-red)', animation: 'fadeIn 0.2s' }}>Chưa đến lúc!</div>}
            </div>
          )}
          {phase === 'finished' && (
            <div className="game-finish" style={{ padding: '48px' }}>
              <div className="finish-icon">👁️</div>
              <h3>Focus Tracking Hoàn thành!</h3>
              <p className="finish-subtitle">Khả năng tập trung của bạn</p>
              <div className="finish-xp">+{xpEarned} XP</div>
              <div className="finish-stats">
                <div className="finish-stat"><div className="value">{score}</div><div className="label">Điểm</div></div>
                <div className="finish-stat"><div className="value">{hits}/{TOTAL_ROUNDS}</div><div className="label">Hits</div></div>
                <div className="finish-stat"><div className="value">{avgRT}ms</div><div className="label">TB phản xạ</div></div>
                <div className="finish-stat"><div className="value">{falseClicks}</div><div className="label">False clicks</div></div>
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <button onClick={startGame} className="btn btn-primary btn-large">Chơi lại</button>
                <Link href="/mode/cognitive" className="btn btn-secondary btn-large">← Quay lại</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
