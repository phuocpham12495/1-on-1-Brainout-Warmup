'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const DIRECTIONS = [
  { emoji: '⬆️', name: 'Trên', pos: [1, 0] },
  { emoji: '⬇️', name: 'Dưới', pos: [1, 2] },
  { emoji: '⬅️', name: 'Trái', pos: [0, 1] },
  { emoji: '➡️', name: 'Phải', pos: [2, 1] },
];

export default function AudioAwarenessPage() {
  const [phase, setPhase] = useState('idle');
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [currentDir, setCurrentDir] = useState(null);
  const [showDir, setShowDir] = useState(true);
  const [feedback, setFeedback] = useState(null);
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
    nextRound(0);
  };

  const nextRound = (r) => {
    if (r >= TOTAL) { finishGame(); return; }
    const dir = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];
    setCurrentDir(dir);
    setRound(r + 1);
    setFeedback(null);
    setShowDir(true);
    startRef.current = Date.now();
    // Hide direction indicator after brief flash
    timerRef.current = setTimeout(() => {
      setShowDir(false);
    }, 800);
  };

  const handleDirClick = (dir) => {
    if (feedback || !currentDir) return;
    clearTimeout(timerRef.current);
    const rt = Date.now() - startRef.current;
    setTotalRT(p => p + rt);
    if (dir.name === currentDir.name) {
      setCorrect(p => p + 1);
      setScore(p => p + Math.max(5, 25 - Math.floor(rt / 200)));
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }
    setTimeout(() => nextRound(round), 700);
  };

  const finishGame = () => {
    clearTimeout(timerRef.current);
    setPhase('finished');
    const accuracy = TOTAL > 0 ? Math.round((correct / TOTAL) * 100) : 0;
    const xpEarned = 20 + Math.floor(accuracy / 5);
    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('brainWarmupState') || '{"gameResults":[],"user":{"xp":0}}');
      saved.gameResults = saved.gameResults || [];
      saved.gameResults.push({ gameType: 'audio-awareness', gameName: 'Audio Awareness', score, accuracy, xpEarned, timestamp: Date.now() });
      saved.user = saved.user || { xp: 0 };
      saved.user.xp = (saved.user.xp || 0) + xpEarned;
      localStorage.setItem('brainWarmupState', JSON.stringify(saved));
    }
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);
  const accuracy = TOTAL > 0 ? Math.round((correct / TOTAL) * 100) : 0;
  const avgRT = correct > 0 ? Math.round(totalRT / correct) : 0;
  const xpEarned = 20 + Math.floor(accuracy / 5);

  // Build 3x3 grid
  const grid = Array.from({ length: 9 }, (_, i) => {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const dir = DIRECTIONS.find(d => d.pos[0] === col && d.pos[1] === row);
    const isCenter = row === 1 && col === 1;
    return { row, col, dir, isCenter };
  });

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', padding: '48px 24px' }}>
      <div className="game-container">
        <div className="game-header">
          <Link href="/mode/physical" className="back-btn">← Physical Mode</Link>
          {phase === 'playing' && (
            <div className="game-score-bar">
              <div className="score-item"><span className="label">Round</span> {round}/{TOTAL}</div>
              <div className="score-item"><span className="label">Score</span> {score}</div>
            </div>
          )}
        </div>
        <div className="game-area">
          {phase === 'idle' && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>🔊</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Audio Awareness</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '400px' }}>Mũi tên hiện lên nhanh → nhấn đúng hướng. Rèn phản xạ với tín hiệu!</p>
              <button onClick={startGame} className="btn btn-primary btn-large">Bắt đầu</button>
            </div>
          )}
          {phase === 'playing' && (
            <div style={{ textAlign: 'center' }}>
              <div className={`audio-indicator ${showDir ? 'playing' : ''}`}>
                {showDir && currentDir ? currentDir.emoji : '🔊'}
              </div>
              {feedback && (
                <div style={{ fontSize: '20px', margin: '12px 0', animation: 'fadeIn 0.3s' }}>
                  {feedback === 'correct' ? '✅' : '❌'}
                </div>
              )}
              <div className="audio-direction-btns" style={{ margin: '0 auto' }}>
                {grid.map((cell, i) => {
                  if (cell.isCenter) {
                    return <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', color: 'var(--text-tertiary)' }}>🎯</div>;
                  }
                  if (!cell.dir) {
                    return <div key={i} />;
                  }
                  return (
                    <button
                      key={i}
                      className="audio-dir-btn"
                      onClick={() => handleDirClick(cell.dir)}
                    >
                      {cell.dir.emoji}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          {phase === 'finished' && (
            <div className="game-finish">
              <div className="finish-icon">🔊</div>
              <h3>Audio Awareness Hoàn thành!</h3>
              <p className="finish-subtitle">Khả năng phản ứng âm thanh</p>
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
