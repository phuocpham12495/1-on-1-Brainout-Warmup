'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';

const TOTAL_TARGETS = 15;

function getRandomEdgePosition(arenaW, arenaH, margin = 50) {
  const edge = Math.floor(Math.random() * 4);
  let x, y;
  switch (edge) {
    case 0: x = Math.random() * (arenaW - margin * 2) + margin; y = margin; break;
    case 1: x = Math.random() * (arenaW - margin * 2) + margin; y = arenaH - margin; break;
    case 2: x = margin; y = Math.random() * (arenaH - margin * 2) + margin; break;
    default: x = arenaW - margin; y = Math.random() * (arenaH - margin * 2) + margin; break;
  }
  return { x, y };
}

export default function PeripheralVisionPage() {
  const [gameState, setGameState] = useState('idle');
  const [targetIndex, setTargetIndex] = useState(0);
  const [target, setTarget] = useState(null);
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [reactionTimes, setReactionTimes] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const targetTimer = useRef(null);
  const spawnTimer = useRef(null);
  const targetAppearTime = useRef(0);
  const arenaRef = useRef(null);

  const getTimeWindow = useCallback((idx) => {
    return Math.max(800, 1500 - idx * 50);
  }, []);

  const clearTimers = useCallback(() => {
    if (targetTimer.current) clearTimeout(targetTimer.current);
    if (spawnTimer.current) clearTimeout(spawnTimer.current);
  }, []);

  const spawnTarget = useCallback((idx) => {
    if (idx >= TOTAL_TARGETS) {
      setTarget(null);
      setGameState('finished');
      return;
    }
    const arena = arenaRef.current;
    const w = arena ? arena.offsetWidth : 700;
    const h = arena ? arena.offsetHeight : 450;
    const pos = getRandomEdgePosition(w, h);
    setTarget({ x: pos.x - 18, y: pos.y - 18, id: idx });
    setTargetIndex(idx);
    targetAppearTime.current = Date.now();

    const window = getTimeWindow(idx);
    targetTimer.current = setTimeout(() => {
      setTarget(null);
      setMisses((m) => m + 1);
      setFeedback({ type: 'miss', text: 'Trượt!' });
      setTimeout(() => setFeedback(null), 500);
      spawnTimer.current = setTimeout(() => spawnTarget(idx + 1), 600);
    }, window);
  }, [getTimeWindow]);

  const startGame = useCallback(() => {
    setGameState('playing');
    setScore(0);
    setHits(0);
    setMisses(0);
    setReactionTimes([]);
    setTargetIndex(0);
    setTarget(null);
    setFeedback(null);
    setTimeout(() => spawnTarget(0), 1000);
  }, [spawnTarget]);

  const handleTargetClick = useCallback(() => {
    clearTimers();
    const rt = Date.now() - targetAppearTime.current;
    setReactionTimes((prev) => [...prev, rt]);
    setHits((h) => h + 1);
    const points = Math.max(10, Math.round(150 - rt / 5));
    setScore((s) => s + points);
    setTarget(null);
    setFeedback({ type: 'hit', text: `${rt}ms +${points}` });
    setTimeout(() => setFeedback(null), 500);
    const nextIdx = targetIndex + 1;
    spawnTimer.current = setTimeout(() => spawnTarget(nextIdx), 600);
  }, [targetIndex, spawnTarget, clearTimers]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // Save results
  useEffect(() => {
    if (gameState !== 'finished') return;
    const accuracy = TOTAL_TARGETS > 0 ? Math.round((hits / TOTAL_TARGETS) * 100) : 0;
    const avgRT = reactionTimes.length > 0 ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length) : 0;
    const xpEarned = 20 + Math.round(accuracy * 0.3) + Math.max(0, Math.round((1000 - avgRT) / 20));

    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('brainWarmupState') || '{"gameResults":[]}');
      saved.gameResults = saved.gameResults || [];
      saved.gameResults.push({ gameType: 'peripheral-vision', gameName: 'Peripheral Vision Test', score, accuracy, xpEarned, timestamp: Date.now() });
      saved.user = saved.user || { xp: 0 };
      saved.user.xp = (saved.user.xp || 0) + xpEarned;
      localStorage.setItem('brainWarmupState', JSON.stringify(saved));
    }
  }, [gameState, hits, reactionTimes, score]);

  const accuracy = TOTAL_TARGETS > 0 ? Math.round((hits / TOTAL_TARGETS) * 100) : 0;
  const avgRT = reactionTimes.length > 0 ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length) : 0;
  const xpEarned = 20 + Math.round(accuracy * 0.3) + Math.max(0, Math.round((1000 - avgRT) / 20));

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
              <span className="label">Mục tiêu</span> {targetIndex + (target ? 1 : 0)}/{TOTAL_TARGETS}
            </div>
          </div>
        )}
      </div>

      <div className="game-area">
        {gameState === 'idle' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>👀</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>
              Peripheral Vision Test
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '400px' }}>
              Giữ mắt nhìn vào tâm. Các mục tiêu cam sẽ xuất hiện ở mép màn hình. Bấm nhanh trước khi chúng biến mất!
            </p>
            <button className="btn btn-primary btn-large" onClick={startGame}>
              Bắt đầu
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <div style={{ width: '100%' }}>
            <div className="peripheral-arena" ref={arenaRef}>
              <div className="peripheral-center" />
              {target && (
                <div
                  className="peripheral-target"
                  style={{ left: target.x, top: target.y }}
                  onClick={handleTargetClick}
                />
              )}
              {feedback && (
                <div style={{
                  position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                  fontSize: '18px', fontWeight: 700, pointerEvents: 'none',
                  color: feedback.type === 'hit' ? 'var(--accent-green)' : 'var(--accent-red)',
                  animation: 'fadeIn 0.3s ease'
                }}>
                  {feedback.text}
                </div>
              )}
            </div>
            <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '13px', color: 'var(--text-tertiary)' }}>
              Tốc độ tăng dần • Cửa sổ: {getTimeWindow(targetIndex)}ms
            </div>
          </div>
        )}

        {gameState === 'finished' && (
          <div className="game-finish">
            <div className="finish-icon">🎯</div>
            <h3>Hoàn thành!</h3>
            <p className="finish-subtitle">Kết quả Peripheral Vision Test</p>
            <div className="finish-stats">
              <div className="finish-stat">
                <div className="value" style={{ color: 'var(--accent-cyan)' }}>{score}</div>
                <div className="label">Điểm</div>
              </div>
              <div className="finish-stat">
                <div className="value" style={{ color: 'var(--accent-green)' }}>{accuracy}%</div>
                <div className="label">Chính xác</div>
              </div>
              <div className="finish-stat">
                <div className="value" style={{ color: 'var(--accent-purple)' }}>{avgRT}ms</div>
                <div className="label">TB phản xạ</div>
              </div>
              <div className="finish-stat">
                <div className="value" style={{ color: 'var(--accent-orange)' }}>{hits}/{TOTAL_TARGETS}</div>
                <div className="label">Trúng</div>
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
