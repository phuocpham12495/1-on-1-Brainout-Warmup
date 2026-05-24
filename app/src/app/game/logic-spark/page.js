'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const PUZZLES = [
  { seq: [2, 4, 6, 8], answer: 10, options: [10, 12, 9, 11] },
  { seq: [1, 3, 9, 27], answer: 81, options: [81, 54, 36, 72] },
  { seq: [5, 10, 20, 40], answer: 80, options: [60, 80, 100, 50] },
  { seq: [1, 1, 2, 3, 5], answer: 8, options: [7, 8, 10, 6] },
  { seq: [3, 6, 12, 24], answer: 48, options: [36, 48, 30, 42] },
  { seq: [100, 90, 81, 73], answer: 66, options: [66, 64, 68, 70] },
  { seq: [1, 4, 9, 16], answer: 25, options: [20, 25, 30, 36] },
  { seq: [2, 6, 18, 54], answer: 162, options: [108, 162, 180, 216] },
  { seq: [0, 1, 1, 2, 3, 5], answer: 8, options: [7, 8, 13, 6] },
  { seq: [7, 14, 28, 56], answer: 112, options: [84, 98, 112, 64] },
  { seq: [1, 8, 27, 64], answer: 125, options: [100, 125, 216, 81] },
  { seq: [10, 7, 4, 1], answer: -2, options: [-2, -1, 0, -3] },
];

export default function LogicSparkPage() {
  const [phase, setPhase] = useState('idle');
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [puzzle, setPuzzle] = useState(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [feedback, setFeedback] = useState(null);
  const [selected, setSelected] = useState(null);
  const timerRef = useRef(null);
  const TOTAL = 8;

  const startGame = () => {
    setPhase('playing');
    setRound(0);
    setScore(0);
    setCorrect(0);
    nextPuzzle(0);
  };

  const nextPuzzle = (r) => {
    if (r >= TOTAL) { finishGame(); return; }
    const shuffled = [...PUZZLES].sort(() => Math.random() - 0.5);
    setPuzzle(shuffled[r % shuffled.length]);
    setRound(r + 1);
    setTimeLeft(15);
    setFeedback(null);
    setSelected(null);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setFeedback('timeout');
          setTimeout(() => nextPuzzle(r + 1), 1000);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  const handleSelect = (val) => {
    if (feedback || !puzzle) return;
    clearInterval(timerRef.current);
    setSelected(val);
    if (val === puzzle.answer) {
      setFeedback('correct');
      setCorrect(p => p + 1);
      setScore(p => p + 10 + timeLeft);
    } else {
      setFeedback('wrong');
    }
    setTimeout(() => nextPuzzle(round), 1000);
  };

  const finishGame = () => {
    clearInterval(timerRef.current);
    setPhase('finished');
    const accuracy = TOTAL > 0 ? Math.round((correct / TOTAL) * 100) : 0;
    const xpEarned = 20 + correct * 5;
    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('brainWarmupState') || '{"gameResults":[],"user":{"xp":0}}');
      saved.gameResults = saved.gameResults || [];
      saved.gameResults.push({ gameType: 'logic-spark', gameName: 'Logic Spark', score, accuracy, xpEarned, timestamp: Date.now() });
      saved.user = saved.user || { xp: 0 };
      saved.user.xp = (saved.user.xp || 0) + xpEarned;
      localStorage.setItem('brainWarmupState', JSON.stringify(saved));
    }
  };

  useEffect(() => () => clearInterval(timerRef.current), []);

  const accuracy = TOTAL > 0 ? Math.round((correct / TOTAL) * 100) : 0;
  const xpEarned = 20 + correct * 5;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', padding: '48px 24px' }}>
      <div className="game-container">
        <div className="game-header">
          <Link href="/mode/cognitive" className="back-btn">← Cognitive Mode</Link>
          {phase === 'playing' && (
            <div className="game-score-bar">
              <div className="score-item"><span className="label">Puzzle</span> {round}/{TOTAL}</div>
              <div className="score-item" style={{ color: timeLeft <= 5 ? 'var(--accent-red)' : undefined }}><span className="label">⏱</span> {timeLeft}s</div>
              <div className="score-item"><span className="label">Score</span> {score}</div>
            </div>
          )}
        </div>
        <div className="game-area">
          {phase === 'idle' && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>💡</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Logic Spark</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '400px' }}>Tìm số tiếp theo trong chuỗi. 15 giây mỗi puzzle!</p>
              <button onClick={startGame} className="btn btn-primary btn-large">Bắt đầu</button>
            </div>
          )}
          {phase === 'playing' && puzzle && (
            <div className="logic-puzzle" style={{ width: '100%' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>Tìm số tiếp theo:</p>
              <div className="logic-sequence">
                {puzzle.seq.map((n, i) => (
                  <div key={i} className="logic-item">{n}</div>
                ))}
                <div className="logic-item question">?</div>
              </div>
              {feedback && (
                <div style={{ fontSize: '20px', margin: '12px 0', animation: 'fadeIn 0.3s' }}>
                  {feedback === 'correct' ? '✅ Chính xác!' : feedback === 'wrong' ? `❌ Đáp án: ${puzzle.answer}` : `⏰ Hết giờ! Đáp án: ${puzzle.answer}`}
                </div>
              )}
              <div className="logic-options">
                {puzzle.options.map((opt) => (
                  <div
                    key={opt}
                    className={`logic-option ${selected === opt ? (opt === puzzle.answer ? 'correct' : 'wrong') : ''}`}
                    onClick={() => handleSelect(opt)}
                  >
                    {opt}
                  </div>
                ))}
              </div>
            </div>
          )}
          {phase === 'finished' && (
            <div className="game-finish">
              <div className="finish-icon">💡</div>
              <h3>Logic Spark Hoàn thành!</h3>
              <p className="finish-subtitle">Tư duy logic của bạn</p>
              <div className="finish-xp">+{xpEarned} XP</div>
              <div className="finish-stats">
                <div className="finish-stat"><div className="value">{score}</div><div className="label">Điểm</div></div>
                <div className="finish-stat"><div className="value">{correct}/{TOTAL}</div><div className="label">Đúng</div></div>
                <div className="finish-stat"><div className="value">{accuracy}%</div><div className="label">Chính xác</div></div>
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
