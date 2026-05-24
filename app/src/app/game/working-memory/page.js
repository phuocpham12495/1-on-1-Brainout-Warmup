'use client';
import { useState, useCallback } from 'react';
import Link from 'next/link';

export default function WorkingMemoryPage() {
  const [phase, setPhase] = useState('idle');
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [seqLen, setSeqLen] = useState(3);
  const [sequence, setSequence] = useState([]);
  const [showIdx, setShowIdx] = useState(-1);
  const [userSeq, setUserSeq] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [maxLen, setMaxLen] = useState(3);
  const TOTAL_ROUNDS = 8;
  const GRID = 16;

  const startGame = () => {
    setPhase('playing');
    setRound(0);
    setScore(0);
    setCorrect(0);
    setSeqLen(3);
    setMaxLen(3);
    startRound(3, 0);
  };

  const startRound = (len, r) => {
    if (r >= TOTAL_ROUNDS) { finishGame(score, correct, Math.max(maxLen, len)); return; }
    const seq = [];
    while (seq.length < len) {
      const n = Math.floor(Math.random() * GRID);
      if (!seq.includes(n)) seq.push(n);
    }
    setSequence(seq);
    setUserSeq([]);
    setFeedback(null);
    setRound(r + 1);
    showSequence(seq, 0);
  };

  const showSequence = (seq, idx) => {
    if (idx >= seq.length) { setShowIdx(-1); setFeedback('input'); return; }
    setShowIdx(seq[idx]);
    setTimeout(() => { setShowIdx(-1); setTimeout(() => showSequence(seq, idx + 1), 200); }, 600);
  };

  const handleCellClick = (idx) => {
    if (feedback !== 'input') return;
    const newUserSeq = [...userSeq, idx];
    setUserSeq(newUserSeq);
    const pos = newUserSeq.length - 1;
    if (sequence[pos] !== idx) {
      setFeedback('wrong');
      setTimeout(() => {
        const newLen = Math.max(3, seqLen);
        setSeqLen(newLen);
        startRound(newLen, round);
      }, 1000);
      return;
    }
    if (newUserSeq.length === sequence.length) {
      setFeedback('correct');
      setCorrect(p => p + 1);
      setScore(p => p + seqLen * 10);
      const newLen = seqLen + 1;
      setSeqLen(newLen);
      setMaxLen(m => Math.max(m, newLen));
      setTimeout(() => startRound(newLen, round), 1000);
    }
  };

  const finishGame = useCallback((finalScore, finalCorrect, finalMax) => {
    setPhase('finished');
    setMaxLen(finalMax);
    const accuracy = TOTAL_ROUNDS > 0 ? Math.round((finalCorrect / TOTAL_ROUNDS) * 100) : 0;
    const xpEarned = 20 + finalCorrect * 5;
    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('brainWarmupState') || '{"gameResults":[],"user":{"xp":0}}');
      saved.gameResults = saved.gameResults || [];
      saved.gameResults.push({ gameType: 'working-memory', gameName: 'Working Memory', score: finalScore, accuracy, xpEarned, timestamp: Date.now() });
      saved.user = saved.user || { xp: 0 };
      saved.user.xp = (saved.user.xp || 0) + xpEarned;
      localStorage.setItem('brainWarmupState', JSON.stringify(saved));
    }
  }, []);

  const accuracy = TOTAL_ROUNDS > 0 ? Math.round((correct / TOTAL_ROUNDS) * 100) : 0;
  const xpEarned = 20 + correct * 5;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', padding: '48px 24px' }}>
      <div className="game-container">
        <div className="game-header">
          <Link href="/mode/cognitive" className="back-btn">← Cognitive Mode</Link>
          {phase === 'playing' && (
            <div className="game-score-bar">
              <div className="score-item"><span className="label">Round</span> {round}/{TOTAL_ROUNDS}</div>
              <div className="score-item"><span className="label">Chuỗi</span> {seqLen}</div>
              <div className="score-item"><span className="label">Score</span> {score}</div>
            </div>
          )}
        </div>
        <div className="game-area">
          {phase === 'idle' && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>🧩</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Working Memory</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '400px' }}>Ghi nhớ thứ tự các ô sáng lên và nhấn lại đúng thứ tự</p>
              <button onClick={startGame} className="btn btn-primary btn-large">Bắt đầu</button>
            </div>
          )}
          {phase === 'playing' && (
            <div style={{ textAlign: 'center', width: '100%' }}>
              <p style={{ marginBottom: '16px', color: feedback === 'input' ? 'var(--accent-cyan)' : 'var(--text-secondary)', fontWeight: 600 }}>
                {feedback === 'input' ? '👆 Nhấn lại đúng thứ tự!' : feedback === 'correct' ? '✅ Chính xác!' : feedback === 'wrong' ? '❌ Sai rồi!' : '👀 Ghi nhớ...'}
              </p>
              <div className="memory-grid" style={{ margin: '0 auto' }}>
                {Array.from({ length: GRID }).map((_, i) => {
                  let cls = 'memory-cell';
                  if (showIdx === i) cls += ' highlighted';
                  if (feedback === 'input' && userSeq.includes(i)) cls += ' selected';
                  if (feedback === 'correct' && sequence.includes(i)) cls += ' correct-reveal';
                  if (feedback === 'wrong' && sequence.includes(i) && !userSeq.includes(i)) cls += ' wrong-reveal';
                  return <div key={i} className={cls} onClick={() => handleCellClick(i)} />;
                })}
              </div>
            </div>
          )}
          {phase === 'finished' && (
            <div className="game-finish">
              <div className="finish-icon">🧩</div>
              <h3>Working Memory Hoàn thành!</h3>
              <p className="finish-subtitle">Trí nhớ ngắn hạn của bạn</p>
              <div className="finish-xp">+{xpEarned} XP</div>
              <div className="finish-stats">
                <div className="finish-stat"><div className="value">{score}</div><div className="label">Điểm</div></div>
                <div className="finish-stat"><div className="value">{correct}/{TOTAL_ROUNDS}</div><div className="label">Đúng</div></div>
                <div className="finish-stat"><div className="value">{maxLen}</div><div className="label">Max chuỗi</div></div>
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
