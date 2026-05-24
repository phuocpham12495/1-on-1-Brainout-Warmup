'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const TEXTS = [
  'const app = express();',
  'npm install react',
  'git commit -m "fix"',
  'docker build -t app .',
  'SELECT * FROM users;',
  'function fibonacci(n) {',
  'import React from "react"',
  'console.log("Hello!");',
  'kubectl get pods -n dev',
  'python manage.py runserver',
  'chmod +x ./deploy.sh',
  'export default App;',
];

export default function TypingSprintPage() {
  const [phase, setPhase] = useState('idle');
  const [text, setText] = useState('');
  const [typed, setTyped] = useState('');
  const [timeLeft, setTimeLeft] = useState(30);
  const [charIdx, setCharIdx] = useState(0);
  const [errors, setErrors] = useState(0);
  const [totalTyped, setTotalTyped] = useState(0);
  const inputRef = useRef(null);
  const timerRef = useRef(null);

  const startGame = () => {
    const shuffled = [...TEXTS].sort(() => Math.random() - 0.5);
    const fullText = shuffled.slice(0, 5).join('\n');
    setText(fullText);
    setTyped('');
    setCharIdx(0);
    setErrors(0);
    setTotalTyped(0);
    setTimeLeft(30);
    setPhase('playing');
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  useEffect(() => {
    if (phase !== 'playing') return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); setPhase('finished'); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase]);

  useEffect(() => {
    if (phase === 'finished') {
      const wpm = Math.round((totalTyped / 5) / (30 / 60));
      const accuracy = totalTyped > 0 ? Math.round(((totalTyped - errors) / totalTyped) * 100) : 0;
      const xpEarned = 20 + Math.floor(wpm / 3);
      if (typeof window !== 'undefined') {
        const saved = JSON.parse(localStorage.getItem('brainWarmupState') || '{"gameResults":[],"user":{"xp":0}}');
        saved.gameResults = saved.gameResults || [];
        saved.gameResults.push({ gameType: 'typing-sprint', gameName: 'Typing Sprint', score: wpm, accuracy, xpEarned, timestamp: Date.now() });
        saved.user = saved.user || { xp: 0 };
        saved.user.xp = (saved.user.xp || 0) + xpEarned;
        localStorage.setItem('brainWarmupState', JSON.stringify(saved));
      }
    }
  }, [phase, totalTyped, errors]);

  const handleInput = (e) => {
    if (phase !== 'playing') return;
    const val = e.target.value;
    const lastChar = val[val.length - 1];
    if (charIdx < text.length) {
      setTotalTyped(p => p + 1);
      if (lastChar === text[charIdx]) {
        setCharIdx(p => p + 1);
      } else {
        setErrors(p => p + 1);
        setCharIdx(p => p + 1);
      }
    }
    setTyped(val);
    if (charIdx >= text.length - 1) {
      clearInterval(timerRef.current);
      setPhase('finished');
    }
  };

  const wpm = Math.round((totalTyped / 5) / ((30 - timeLeft || 1) / 60));
  const accuracy = totalTyped > 0 ? Math.round(((totalTyped - errors) / totalTyped) * 100) : 0;
  const xpEarned = 20 + Math.floor((totalTyped / 5 / (30 / 60)) / 3);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', padding: '48px 24px' }}>
      <div className="game-container">
        <div className="game-header">
          <Link href="/mode/cognitive" className="back-btn">← Cognitive Mode</Link>
          {phase === 'playing' && (
            <div className="game-score-bar">
              <div className="score-item" style={{ color: timeLeft <= 5 ? 'var(--accent-red)' : undefined }}><span className="label">Thời gian</span> {timeLeft}s</div>
              <div className="score-item"><span className="label">WPM</span> {wpm}</div>
            </div>
          )}
        </div>
        <div className="game-area">
          {phase === 'idle' && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>⌨️</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Typing Precision Sprint</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '400px' }}>Gõ lại code, command trong 30 giây. Tập trung vào tốc độ và chính xác!</p>
              <button onClick={startGame} className="btn btn-primary btn-large">Bắt đầu</button>
            </div>
          )}
          {phase === 'playing' && (
            <div style={{ width: '100%' }}>
              <div className="typing-display">
                {text.split('').map((char, i) => {
                  let cls = 'char-pending';
                  if (i < charIdx) cls = i < typed.length && typed[i] === char ? 'char-correct' : 'char-wrong';
                  if (i === charIdx) cls += ' char-cursor';
                  return <span key={i} className={cls}>{char === '\n' ? '↵\n' : char}</span>;
                })}
              </div>
              <input ref={inputRef} className="typing-input" value="" onChange={handleInput} autoFocus placeholder="Bắt đầu gõ ở đây..." />
            </div>
          )}
          {phase === 'finished' && (
            <div className="game-finish">
              <div className="finish-icon">⌨️</div>
              <h3>Typing Sprint Hoàn thành!</h3>
              <p className="finish-subtitle">Tốc độ gõ của bạn</p>
              <div className="finish-xp">+{xpEarned} XP</div>
              <div className="finish-stats">
                <div className="finish-stat"><div className="value">{Math.round((totalTyped / 5) / (30 / 60))}</div><div className="label">WPM</div></div>
                <div className="finish-stat"><div className="value">{accuracy}%</div><div className="label">Chính xác</div></div>
                <div className="finish-stat"><div className="value">{totalTyped}</div><div className="label">Ký tự</div></div>
                <div className="finish-stat"><div className="value">{errors}</div><div className="label">Lỗi</div></div>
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
