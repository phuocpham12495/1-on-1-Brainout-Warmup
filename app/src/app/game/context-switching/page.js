'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

export default function ContextSwitchingPage() {
  const [phase, setPhase] = useState('idle');
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [currentItem, setCurrentItem] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [inputVal, setInputVal] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [totalTime, setTotalTime] = useState(0);
  const TOTAL_ROUNDS = 15;

  const generateItem = useCallback(() => {
    const types = ['number', 'number', 'letter', 'letter', 'symbol'];
    const type = types[Math.floor(Math.random() * types.length)];
    if (type === 'number') {
      const a = Math.floor(Math.random() * 50) + 1;
      const b = Math.floor(Math.random() * 20) + 1;
      return { type, display: `${a} + ${b}`, answer: String(a + b), value: a };
    } else if (type === 'letter') {
      const words = ['HELLO', 'WORLD', 'BRAIN', 'FOCUS', 'REACT', 'LOGIC', 'POWER', 'THINK', 'SHARP', 'SMART'];
      const word = words[Math.floor(Math.random() * words.length)];
      return { type, display: word, answer: word.split('').reverse().join('').toLowerCase() };
    } else {
      const symbols = ['@#$', '&*%', '!@#', '$%^', '*&!', '#$@'];
      return { type, display: symbols[Math.floor(Math.random() * symbols.length)], answer: '__IGNORE__' };
    }
  }, []);

  const startGame = () => {
    setPhase('playing');
    setRound(0);
    setScore(0);
    setCorrect(0);
    setTotal(0);
    setTotalTime(0);
    nextRound(0);
  };

  const nextRound = (r) => {
    if (r >= TOTAL_ROUNDS) {
      finishGame();
      return;
    }
    setRound(r + 1);
    setCurrentItem(generateItem());
    setInputVal('');
    setFeedback(null);
    setStartTime(Date.now());
  };

  const handleAnswer = (answer) => {
    if (!currentItem || feedback) return;
    const elapsed = Date.now() - startTime;
    setTotalTime(p => p + elapsed);
    setTotal(p => p + 1);
    const isCorrect = answer.toLowerCase().trim() === currentItem.answer.toLowerCase().trim();
    if (isCorrect) {
      setCorrect(p => p + 1);
      setScore(p => p + Math.max(10, 30 - Math.floor(elapsed / 200)));
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }
    setTimeout(() => nextRound(round), 800);
  };

  const handleIgnore = () => handleAnswer('__IGNORE__');
  const handleSubmit = (e) => { e.preventDefault(); handleAnswer(inputVal); };

  const finishGame = () => {
    setPhase('finished');
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const xpEarned = 20 + Math.floor(accuracy / 5);
    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('brainWarmupState') || '{"gameResults":[],"user":{"xp":0}}');
      saved.gameResults = saved.gameResults || [];
      saved.gameResults.push({ gameType: 'context-switching', gameName: 'Context Switching', score, accuracy, xpEarned, timestamp: Date.now() });
      saved.user = saved.user || { xp: 0 };
      saved.user.xp = (saved.user.xp || 0) + xpEarned;
      localStorage.setItem('brainWarmupState', JSON.stringify(saved));
    }
  };

  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
  const xpEarned = 20 + Math.floor(accuracy / 5);
  const avgTime = total > 0 ? Math.round(totalTime / total) : 0;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', padding: '48px 24px' }}>
      <div className="game-container">
        <div className="game-header">
          <Link href="/mode/cognitive" className="back-btn">← Cognitive Mode</Link>
          {phase === 'playing' && (
            <div className="game-score-bar">
              <div className="score-item"><span className="label">Round</span> {round}/{TOTAL_ROUNDS}</div>
              <div className="score-item"><span className="label">Score</span> {score}</div>
              <div className="score-item"><span className="label">Accuracy</span> {accuracy}%</div>
            </div>
          )}
        </div>

        <div className="game-area">
          {phase === 'idle' && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>🔄</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Context Switching</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '8px', maxWidth: '400px' }}>Số → tính tổng | Chữ → đọc ngược (thường) | Symbol → bỏ qua</p>
              <p style={{ color: 'var(--text-tertiary)', fontSize: '13px', marginBottom: '24px' }}>{TOTAL_ROUNDS} rounds</p>
              <button onClick={startGame} className="btn btn-primary btn-large">Bắt đầu</button>
            </div>
          )}

          {phase === 'playing' && currentItem && (
            <div style={{ textAlign: 'center', width: '100%' }}>
              <div className="context-type-label">
                {currentItem.type === 'number' ? '🔢 Số — Tính tổng' : currentItem.type === 'letter' ? '🔤 Chữ — Đọc ngược (thường)' : '⚡ Symbol — Bỏ qua!'}
              </div>
              <div className="context-display" style={{ color: currentItem.type === 'number' ? 'var(--accent-cyan)' : currentItem.type === 'letter' ? 'var(--accent-purple)' : 'var(--accent-orange)' }}>
                {currentItem.display}
              </div>
              {feedback && (
                <div style={{ fontSize: '24px', marginBottom: '12px', animation: 'fadeIn 0.3s ease' }}>
                  {feedback === 'correct' ? '✅ Chính xác!' : '❌ Sai rồi!'}
                </div>
              )}
              {!feedback && currentItem.type !== 'symbol' && (
                <form onSubmit={handleSubmit} className="context-actions">
                  <input
                    className="typing-input"
                    style={{ maxWidth: '200px', textAlign: 'center' }}
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    autoFocus
                    placeholder={currentItem.type === 'number' ? 'Nhập kết quả...' : 'Nhập chữ ngược...'}
                  />
                  <button type="submit" className="btn btn-primary">Gửi</button>
                </form>
              )}
              {!feedback && currentItem.type === 'symbol' && (
                <div className="context-actions">
                  <button onClick={handleIgnore} className="context-action-btn" style={{ background: 'rgba(245,158,11,0.15)', borderColor: 'rgba(245,158,11,0.3)', color: 'var(--accent-orange)' }}>
                    🚫 IGNORE
                  </button>
                </div>
              )}
            </div>
          )}

          {phase === 'finished' && (
            <div className="game-finish">
              <div className="finish-icon">🔄</div>
              <h3>Context Switching Hoàn thành!</h3>
              <p className="finish-subtitle">Khả năng đa nhiệm của bạn</p>
              <div className="finish-xp">+{xpEarned} XP</div>
              <div className="finish-stats">
                <div className="finish-stat"><div className="value">{score}</div><div className="label">Điểm</div></div>
                <div className="finish-stat"><div className="value">{accuracy}%</div><div className="label">Chính xác</div></div>
                <div className="finish-stat"><div className="value">{correct}/{total}</div><div className="label">Đúng</div></div>
                <div className="finish-stat"><div className="value">{avgTime}ms</div><div className="label">TB thời gian</div></div>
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
