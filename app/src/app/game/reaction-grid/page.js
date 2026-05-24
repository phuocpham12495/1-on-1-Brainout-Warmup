'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';

const TOTAL_ROUNDS = 10;
const GRID_SIZE = 16; // 4x4

function getDelay(round) {
  // Speed increases: starts at 1800ms, decreases each round
  return Math.max(600, 1800 - round * 120);
}

export default function ReactionGridPage() {
  const [gameState, setGameState] = useState('idle'); // idle | playing | finished
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [reactionTimes, setReactionTimes] = useState([]);
  const [cells, setCells] = useState(Array(GRID_SIZE).fill('neutral'));
  const [canClick, setCanClick] = useState(false);
  const [feedback, setFeedback] = useState(null); // { index, type }
  const targetTimeRef = useRef(null);
  const timerRef = useRef(null);
  const roundTimerRef = useRef(null);

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (roundTimerRef.current) clearTimeout(roundTimerRef.current);
  }, []);

  const finishGame = useCallback((finalHits, finalMisses, finalReactionTimes, finalScore) => {
    clearTimers();
    setGameState('finished');
    setCanClick(false);
    setCells(Array(GRID_SIZE).fill('neutral'));

    const totalAttempts = finalHits + finalMisses;
    const accuracy = totalAttempts > 0 ? Math.round((finalHits / totalAttempts) * 100) : 0;
    const avgReaction = finalReactionTimes.length > 0
      ? Math.round(finalReactionTimes.reduce((a, b) => a + b, 0) / finalReactionTimes.length)
      : 0;
    const xpEarned = 20 + Math.round(accuracy * 0.3) + Math.max(0, Math.round((500 - avgReaction) * 0.05));

    // Save results
    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('brainWarmupState') || '{"gameResults":[]}');
      saved.gameResults = saved.gameResults || [];
      saved.gameResults.push({
        gameType: 'reaction-grid',
        gameName: 'Reaction Grid',
        score: finalScore,
        accuracy,
        avgReaction,
        xpEarned,
        timestamp: Date.now(),
      });
      saved.user = saved.user || { xp: 0 };
      saved.user.xp = (saved.user.xp || 0) + xpEarned;
      localStorage.setItem('brainWarmupState', JSON.stringify(saved));
    }
  }, [clearTimers]);

  const startRound = useCallback((currentRound, currentHits, currentMisses, currentReactionTimes, currentScore) => {
    if (currentRound >= TOTAL_ROUNDS) {
      finishGame(currentHits, currentMisses, currentReactionTimes, currentScore);
      return;
    }

    setCells(Array(GRID_SIZE).fill('neutral'));
    setFeedback(null);
    setCanClick(false);

    const delay = getDelay(currentRound);

    // Pick a random target cell
    const targetIndex = Math.floor(Math.random() * GRID_SIZE);

    // Pick 1-2 fake cells (different from target)
    const fakeCount = currentRound >= 5 ? 2 : 1;
    const fakeIndices = [];
    while (fakeIndices.length < fakeCount) {
      const idx = Math.floor(Math.random() * GRID_SIZE);
      if (idx !== targetIndex && !fakeIndices.includes(idx)) {
        fakeIndices.push(idx);
      }
    }

    // Pick 0-1 distractor cells
    const distractorIndices = [];
    if (currentRound >= 3) {
      let dIdx;
      do {
        dIdx = Math.floor(Math.random() * GRID_SIZE);
      } while (dIdx === targetIndex || fakeIndices.includes(dIdx));
      distractorIndices.push(dIdx);
    }

    // Show distractors briefly first
    if (distractorIndices.length > 0) {
      const distractorCells = Array(GRID_SIZE).fill('neutral');
      distractorIndices.forEach((i) => { distractorCells[i] = 'distractor'; });
      setCells([...distractorCells]);

      timerRef.current = setTimeout(() => {
        // Now show target and fakes
        const newCells = Array(GRID_SIZE).fill('neutral');
        newCells[targetIndex] = 'target';
        fakeIndices.forEach((i) => { newCells[i] = 'fake'; });
        setCells([...newCells]);
        targetTimeRef.current = Date.now();
        setCanClick(true);

        // Auto-miss if not clicked in time
        roundTimerRef.current = setTimeout(() => {
          setCanClick(false);
          setMisses((p) => p + 1);
          const newMisses = currentMisses + 1;
          setFeedback({ index: targetIndex, type: 'timeout' });
          const nextRound = currentRound + 1;
          setRound(nextRound);

          timerRef.current = setTimeout(() => {
            startRound(nextRound, currentHits, newMisses, currentReactionTimes, currentScore);
          }, 800);
        }, delay + 500);
      }, 400);
    } else {
      timerRef.current = setTimeout(() => {
        const newCells = Array(GRID_SIZE).fill('neutral');
        newCells[targetIndex] = 'target';
        fakeIndices.forEach((i) => { newCells[i] = 'fake'; });
        setCells([...newCells]);
        targetTimeRef.current = Date.now();
        setCanClick(true);

        roundTimerRef.current = setTimeout(() => {
          setCanClick(false);
          setMisses((p) => p + 1);
          const newMisses = currentMisses + 1;
          setFeedback({ index: targetIndex, type: 'timeout' });
          const nextRound = currentRound + 1;
          setRound(nextRound);

          timerRef.current = setTimeout(() => {
            startRound(nextRound, currentHits, newMisses, currentReactionTimes, currentScore);
          }, 800);
        }, delay + 500);
      }, 300);
    }
  }, [finishGame]);

  const handleCellClick = useCallback((index) => {
    if (!canClick) return;

    const cellType = cells[index];
    setCanClick(false);
    clearTimers();

    if (cellType === 'target') {
      const rt = Date.now() - targetTimeRef.current;
      const newHits = hits + 1;
      const newRT = [...reactionTimes, rt];
      const roundScore = Math.max(10, Math.round(150 - rt * 0.2));
      const newScore = score + roundScore;

      setHits(newHits);
      setReactionTimes(newRT);
      setScore(newScore);
      setFeedback({ index, type: 'correct' });

      const updatedCells = [...cells];
      updatedCells[index] = 'correct';
      setCells(updatedCells);

      const nextRound = round + 1;
      setRound(nextRound);

      timerRef.current = setTimeout(() => {
        startRound(nextRound, newHits, misses, newRT, newScore);
      }, 600);
    } else {
      // Clicked fake or neutral = miss
      const newMisses = misses + 1;
      setMisses(newMisses);
      setFeedback({ index, type: 'wrong' });

      const updatedCells = [...cells];
      updatedCells[index] = 'wrong';
      setCells(updatedCells);

      const nextRound = round + 1;
      setRound(nextRound);

      timerRef.current = setTimeout(() => {
        startRound(nextRound, hits, newMisses, reactionTimes, score);
      }, 600);
    }
  }, [canClick, cells, hits, misses, reactionTimes, score, round, clearTimers, startRound]);

  const startGame = useCallback(() => {
    setGameState('playing');
    setRound(0);
    setScore(0);
    setHits(0);
    setMisses(0);
    setReactionTimes([]);
    setCells(Array(GRID_SIZE).fill('neutral'));
    setFeedback(null);
    startRound(0, 0, 0, [], 0);
  }, [startRound]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // Computed stats
  const totalAttempts = hits + misses;
  const accuracy = totalAttempts > 0 ? Math.round((hits / totalAttempts) * 100) : 0;
  const avgReaction = reactionTimes.length > 0
    ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)
    : 0;
  const xpEarned = 20 + Math.round(accuracy * 0.3) + Math.max(0, Math.round((500 - avgReaction) * 0.05));

  return (
    <div className="main-content">
      <div className="game-container">
        {/* Header */}
        <div className="game-header">
          <Link href="/mode/cognitive" className="back-btn">← Cognitive Mode</Link>
          {gameState === 'playing' && (
            <div className="game-score-bar">
              <div className="score-item">
                <span className="label">Round</span> {round + 1}/{TOTAL_ROUNDS}
              </div>
              <div className="score-item">
                <span className="label">Score</span> {score}
              </div>
              <div className="score-item">
                <span className="label">Hits</span> {hits}
              </div>
            </div>
          )}
        </div>

        {/* Game Area */}
        <div className={`game-area ${gameState === 'playing' ? 'active' : ''}`}>
          {/* IDLE / Start Screen */}
          {gameState === 'idle' && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>⚡</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>
                Reaction Grid
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '8px', maxWidth: '400px' }}>
                Bấm nhanh vào ô sáng xanh (target). Tránh ô đỏ (fake) và ô cam (distractor).
              </p>
              <p style={{ color: 'var(--text-tertiary)', fontSize: '13px', marginBottom: '24px' }}>
                {TOTAL_ROUNDS} rounds • Tốc độ tăng dần
              </p>
              <button className="btn btn-primary btn-large" onClick={startGame}>
                Bắt đầu
              </button>
            </div>
          )}

          {/* PLAYING */}
          {gameState === 'playing' && (
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                🟢 Bấm ô <span style={{ color: 'var(--accent-cyan)' }}>xanh</span> • 🔴 Tránh ô <span style={{ color: 'var(--accent-red)' }}>đỏ</span>
              </div>
              <div className="reaction-grid grid-4x4">
                {cells.map((cellState, index) => (
                  <div
                    key={index}
                    className={`reaction-cell ${cellState}`}
                    onClick={() => handleCellClick(index)}
                  />
                ))}
              </div>
              {feedback && (
                <div style={{
                  fontSize: '14px', fontWeight: 600,
                  color: feedback.type === 'correct' ? 'var(--accent-green)'
                    : feedback.type === 'wrong' ? 'var(--accent-red)'
                    : 'var(--accent-orange)',
                }}>
                  {feedback.type === 'correct' && `✓ Hit! ${reactionTimes[reactionTimes.length - 1]}ms`}
                  {feedback.type === 'wrong' && '✗ Wrong cell!'}
                  {feedback.type === 'timeout' && '⏱ Too slow!'}
                </div>
              )}
            </div>
          )}

          {/* FINISHED */}
          {gameState === 'finished' && (
            <div className="game-finish">
              <div className="finish-icon">⚡</div>
              <h3>Reaction Grid Complete!</h3>
              <p className="finish-subtitle">
                {accuracy >= 80 ? 'Phản xạ tuyệt vời! 🔥' : accuracy >= 50 ? 'Khá tốt, tiếp tục rèn luyện! 💪' : 'Cần luyện tập thêm! 🎯'}
              </p>
              <div className="finish-xp">⚡ +{xpEarned} XP</div>
              <div className="finish-stats">
                <div className="finish-stat">
                  <div className="value" style={{ color: 'var(--accent-cyan)' }}>{score}</div>
                  <div className="label">Score</div>
                </div>
                <div className="finish-stat">
                  <div className="value" style={{ color: 'var(--accent-green)' }}>{accuracy}%</div>
                  <div className="label">Accuracy</div>
                </div>
                <div className="finish-stat">
                  <div className="value" style={{ color: 'var(--accent-purple)' }}>{avgReaction}ms</div>
                  <div className="label">Avg Reaction</div>
                </div>
                <div className="finish-stat">
                  <div className="value" style={{ color: 'var(--accent-orange)' }}>{hits}/{totalAttempts}</div>
                  <div className="label">Hits</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn btn-primary btn-large" onClick={startGame}>
                  Chơi lại
                </button>
                <Link href="/mode/cognitive" className="btn btn-secondary btn-large">
                  ← Quay lại
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
