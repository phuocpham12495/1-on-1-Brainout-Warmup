'use client';
import { useState, useRef, useCallback } from 'react';
import Link from 'next/link';

const COLORS = ['#00f0ff', '#a855f7', '#ec4899', '#10b981', '#f59e0b'];
const EMOJIS = ['🔵', '🟣', '🩷', '🟢', '🟡'];

export default function HandCoordinationPage() {
  const [phase, setPhase] = useState('idle');
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [items, setItems] = useState([]);
  const [targets, setTargets] = useState([]);
  const [dragging, setDragging] = useState(null);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const areaRef = useRef(null);
  const startTimeRef = useRef(0);
  const TOTAL = 10;

  const generateRound = useCallback((r) => {
    if (r >= TOTAL) { finishGame(); return; }
    const colorIdx = r % COLORS.length;
    const item = {
      id: r,
      color: COLORS[colorIdx],
      emoji: EMOJIS[colorIdx],
      x: 10 + Math.random() * 30,
      y: 15 + Math.random() * 60,
    };
    const target = {
      id: r,
      color: COLORS[colorIdx],
      x: 55 + Math.random() * 30,
      y: 15 + Math.random() * 60,
    };
    setItems([item]);
    setTargets([target]);
    setRound(r + 1);
    startTimeRef.current = Date.now();
  }, []);

  const startGame = () => {
    setPhase('playing');
    setScore(0);
    setCorrect(0);
    setRound(0);
    generateRound(0);
  };

  const handleMouseDown = (e, item) => {
    e.preventDefault();
    setDragging(item);
    const rect = areaRef.current.getBoundingClientRect();
    setDragPos({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
  };

  const handleTouchStart = (e, item) => {
    setDragging(item);
    const rect = areaRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    setDragPos({ x: ((touch.clientX - rect.left) / rect.width) * 100, y: ((touch.clientY - rect.top) / rect.height) * 100 });
  };

  const handleMove = (e) => {
    if (!dragging || !areaRef.current) return;
    const rect = areaRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    setDragPos({ x: ((clientX - rect.left) / rect.width) * 100, y: ((clientY - rect.top) / rect.height) * 100 });
  };

  const handleUp = () => {
    if (!dragging) return;
    const target = targets.find(t => t.color === dragging.color);
    if (target) {
      const dist = Math.sqrt((dragPos.x - target.x - 4.5) ** 2 + (dragPos.y - target.y - 4.5) ** 2);
      if (dist < 12) {
        const elapsed = Date.now() - startTimeRef.current;
        setCorrect(p => p + 1);
        setScore(p => p + Math.max(5, 25 - Math.floor(elapsed / 200)));
        setDragging(null);
        setTimeout(() => generateRound(round), 300);
        return;
      }
    }
    setDragging(null);
  };

  const finishGame = () => {
    setPhase('finished');
    const accuracy = TOTAL > 0 ? Math.round((correct / TOTAL) * 100) : 0;
    const xpEarned = 20 + Math.floor(accuracy / 5);
    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('brainWarmupState') || '{"gameResults":[],"user":{"xp":0}}');
      saved.gameResults = saved.gameResults || [];
      saved.gameResults.push({ gameType: 'hand-coordination', gameName: 'Hand Coordination', score, accuracy, xpEarned, timestamp: Date.now() });
      saved.user = saved.user || { xp: 0 };
      saved.user.xp = (saved.user.xp || 0) + xpEarned;
      localStorage.setItem('brainWarmupState', JSON.stringify(saved));
    }
  };

  const accuracy = TOTAL > 0 ? Math.round((correct / TOTAL) * 100) : 0;
  const xpEarned = 20 + Math.floor(accuracy / 5);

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
        <div className="game-area" style={{ padding: 0, overflow: 'hidden' }}>
          {phase === 'idle' && (
            <div style={{ textAlign: 'center', padding: '48px' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>🤲</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Hand Coordination</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '400px' }}>Kéo vòng tròn màu vào ô vuông cùng màu. Rèn phối hợp tay-mắt!</p>
              <button onClick={startGame} className="btn btn-primary btn-large">Bắt đầu</button>
            </div>
          )}
          {phase === 'playing' && (
            <div
              ref={areaRef}
              className="coordination-area"
              onMouseMove={handleMove}
              onMouseUp={handleUp}
              onMouseLeave={handleUp}
              onTouchMove={handleMove}
              onTouchEnd={handleUp}
            >
              {targets.map(t => (
                <div key={`t-${t.id}`} className="drop-target" style={{ left: `${t.x}%`, top: `${t.y}%`, borderColor: `${t.color}66` }}>
                  <span style={{ fontSize: '16px', color: t.color }}>⬛</span>
                </div>
              ))}
              {items.map(item => (
                <div
                  key={`i-${item.id}`}
                  className="draggable-item"
                  style={{
                    left: dragging?.id === item.id ? `${dragPos.x}%` : `${item.x}%`,
                    top: dragging?.id === item.id ? `${dragPos.y}%` : `${item.y}%`,
                    background: item.color,
                    transform: 'translate(-50%, -50%)',
                    borderRadius: '50%',
                    zIndex: dragging?.id === item.id ? 10 : 1,
                  }}
                  onMouseDown={(e) => handleMouseDown(e, item)}
                  onTouchStart={(e) => handleTouchStart(e, item)}
                >
                  {item.emoji}
                </div>
              ))}
              <div style={{ position: 'absolute', bottom: '12px', left: '50%', transform: 'translateX(-50%)', fontSize: '13px', color: 'var(--text-tertiary)' }}>
                Kéo vòng tròn → ô vuông cùng màu
              </div>
            </div>
          )}
          {phase === 'finished' && (
            <div className="game-finish" style={{ padding: '48px' }}>
              <div className="finish-icon">🤲</div>
              <h3>Hand Coordination Hoàn thành!</h3>
              <p className="finish-subtitle">Phối hợp tay-mắt của bạn</p>
              <div className="finish-xp">+{xpEarned} XP</div>
              <div className="finish-stats">
                <div className="finish-stat"><div className="value">{score}</div><div className="label">Điểm</div></div>
                <div className="finish-stat"><div className="value">{correct}/{TOTAL}</div><div className="label">Đúng</div></div>
                <div className="finish-stat"><div className="value">{accuracy}%</div><div className="label">Chính xác</div></div>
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
