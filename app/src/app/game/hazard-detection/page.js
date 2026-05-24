'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';

const HAZARDS = [
  { emoji: '⚡', label: 'Điện giật' },
  { emoji: '🔥', label: 'Cháy nổ' },
  { emoji: '💀', label: 'Nguy hiểm' },
  { emoji: '⚠️', label: 'Cảnh báo' },
  { emoji: '🔌', label: 'Dây điện' },
];

const SAFE_ITEMS = [
  { emoji: '🏠', label: 'Nhà' },
  { emoji: '🌳', label: 'Cây' },
  { emoji: '🚗', label: 'Xe' },
  { emoji: '✅', label: 'An toàn' },
  { emoji: '🔧', label: 'Dụng cụ' },
];

const TIME_LIMIT = 20;

function generateScene() {
  const items = [];
  const positions = [];
  const allHazards = HAZARDS.map((h) => ({ ...h, isHazard: true }));
  const allSafe = SAFE_ITEMS.map((s) => ({ ...s, isHazard: false }));
  const all = [...allHazards, ...allSafe];

  for (let i = 0; i < all.length; i++) {
    let x, y, overlap;
    let attempts = 0;
    do {
      x = 8 + Math.random() * 80;
      y = 8 + Math.random() * 78;
      overlap = positions.some(
        (p) => Math.abs(p.x - x) < 10 && Math.abs(p.y - y) < 12
      );
      attempts++;
    } while (overlap && attempts < 30);
    positions.push({ x, y });
    items.push({ ...all[i], id: i, x, y, found: false, wrongClick: false });
  }
  return items;
}

export default function HazardDetectionPage() {
  const [gameState, setGameState] = useState('idle');
  const [items, setItems] = useState([]);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [correctFinds, setCorrectFinds] = useState(0);
  const [falseAlarms, setFalseAlarms] = useState(0);
  const [score, setScore] = useState(0);
  const timerRef = useRef(null);
  const startTimeRef = useRef(0);

  const endGame = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setGameState('finished');
  }, []);

  const startGame = useCallback(() => {
    const sceneItems = generateScene();
    setItems(sceneItems);
    setCorrectFinds(0);
    setFalseAlarms(0);
    setScore(0);
    setTimeLeft(TIME_LIMIT);
    setGameState('playing');
    startTimeRef.current = Date.now();

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setGameState('finished');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }, []);

  const handleItemClick = useCallback((itemId) => {
    setItems((prev) => {
      const item = prev.find((i) => i.id === itemId);
      if (!item || item.found) return prev;

      if (item.isHazard) {
        setCorrectFinds((c) => c + 1);
        setScore((s) => s + 100);
      } else {
        setFalseAlarms((f) => f + 1);
        setScore((s) => Math.max(0, s - 50));
      }

      const updated = prev.map((i) =>
        i.id === itemId
          ? { ...i, found: true, wrongClick: !item.isHazard }
          : i
      );

      // Check if all hazards found
      const hazardsLeft = updated.filter((i) => i.isHazard && !i.found);
      if (hazardsLeft.length === 0) {
        setTimeout(() => {
          if (timerRef.current) clearInterval(timerRef.current);
          setGameState('finished');
        }, 300);
      }

      return updated;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const totalHazards = HAZARDS.length;
  const accuracy = (correctFinds + falseAlarms) > 0
    ? Math.round((correctFinds / (correctFinds + falseAlarms)) * 100)
    : 0;
  const timeTaken = TIME_LIMIT - timeLeft;
  const xpEarned = 20 + Math.round(accuracy * 0.3) + correctFinds * 5 + Math.max(0, (TIME_LIMIT - timeTaken) * 2);

  // Save results
  useEffect(() => {
    if (gameState !== 'finished') return;
    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('brainWarmupState') || '{"gameResults":[]}');
      saved.gameResults = saved.gameResults || [];
      saved.gameResults.push({ gameType: 'hazard-detection', gameName: 'Hazard Detection', score, accuracy, xpEarned, timestamp: Date.now() });
      saved.user = saved.user || { xp: 0 };
      saved.user.xp = (saved.user.xp || 0) + xpEarned;
      localStorage.setItem('brainWarmupState', JSON.stringify(saved));
    }
  }, [gameState, score, accuracy, xpEarned]);

  return (
    <div className="game-container">
      <div className="game-header">
        <Link href="/mode/physical" className="back-btn">← Physical Mode</Link>
        {gameState === 'playing' && (
          <div className="game-score-bar">
            <div className="score-item">
              <span className="label">Điểm</span> {score}
            </div>
            <div className="score-item">
              <span className="label">⏱️</span> {timeLeft}s
            </div>
            <div className="score-item">
              <span className="label">Tìm thấy</span> {correctFinds}/{totalHazards}
            </div>
          </div>
        )}
      </div>

      <div className="game-area">
        {gameState === 'idle' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>⚠️</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>
              Hazard Detection
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '400px' }}>
              Phát hiện {totalHazards} mối nguy hiểm trong hiện trường. Chỉ bấm vào vật nguy hiểm, tránh bấm nhầm vật an toàn!
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
              <div style={{ fontSize: '13px', color: 'var(--accent-red)' }}>
                Nguy hiểm: {HAZARDS.map((h) => h.emoji).join(' ')}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--accent-green)' }}>
                An toàn: {SAFE_ITEMS.map((s) => s.emoji).join(' ')}
              </div>
            </div>
            <button className="btn btn-primary btn-large" onClick={startGame}>
              Bắt đầu
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <div style={{ width: '100%' }}>
            <div className="hazard-scene">
              <div className="scene-bg">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className={`hazard-item${item.found ? ' found' : ''}`}
                    style={{
                      left: `${item.x}%`,
                      top: `${item.y}%`,
                      color: item.wrongClick ? 'var(--accent-red)' : undefined,
                    }}
                    onClick={() => handleItemClick(item.id)}
                    title={item.label}
                  >
                    {item.emoji}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '13px', color: 'var(--text-tertiary)' }}>
              Bấm vào mối nguy hiểm • Thời gian: {TIME_LIMIT} giây
            </div>
          </div>
        )}

        {gameState === 'finished' && (
          <div className="game-finish">
            <div className="finish-icon">{correctFinds === totalHazards ? '🏆' : '⚠️'}</div>
            <h3>{correctFinds === totalHazards ? 'Xuất sắc!' : 'Hoàn thành!'}</h3>
            <p className="finish-subtitle">Kết quả Hazard Detection</p>
            <div className="finish-stats">
              <div className="finish-stat">
                <div className="value" style={{ color: 'var(--accent-cyan)' }}>{score}</div>
                <div className="label">Điểm</div>
              </div>
              <div className="finish-stat">
                <div className="value" style={{ color: 'var(--accent-green)' }}>{correctFinds}/{totalHazards}</div>
                <div className="label">Nguy hiểm tìm thấy</div>
              </div>
              <div className="finish-stat">
                <div className="value" style={{ color: 'var(--accent-red)' }}>{falseAlarms}</div>
                <div className="label">Bấm nhầm</div>
              </div>
              <div className="finish-stat">
                <div className="value" style={{ color: 'var(--accent-purple)' }}>{accuracy}%</div>
                <div className="label">Chính xác</div>
              </div>
            </div>
            <div className="finish-xp">⚡ +{xpEarned} XP</div>
            <div style={{ marginTop: '24px', display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button className="btn btn-primary btn-large" onClick={startGame}>Chơi lại</button>
              <Link href="/mode/physical" className="btn btn-secondary btn-large">Về Physical Mode</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
