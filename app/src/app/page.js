'use client';

import Link from 'next/link';
import AppShell from '@/components/AppShell';
import { useApp } from '@/components/AppProvider';

function DashboardContent() {
  const { user, lastBrainScore, gameResults, getNextRank, loaded } = useApp();

  if (!loaded) return null;

  const nextRank = getNextRank();
  const xpProgress = nextRank
    ? ((user.xp - (nextRank.minXP - (nextRank.minXP > 0 ? 100 : 0))) / (nextRank.minXP - (nextRank.minXP > 100 ? nextRank.minXP - 200 : 0))) * 100
    : 100;

  const todayGames = gameResults.filter(
    (r) => new Date(r.timestamp).toDateString() === new Date().toDateString()
  ).length;

  const getVerdict = () => {
    if (!lastBrainScore) return null;
    const avg = (lastBrainScore.focus + lastBrainScore.reaction + lastBrainScore.memory + lastBrainScore.stability) / 4;
    if (avg >= 80) return { text: 'Ready for Deep Work 🚀', cls: 'ready' };
    if (avg >= 60) return { text: 'Warming Up... ☀️', cls: 'warming' };
    return { text: 'Cần khởi động thêm 💪', cls: 'warming' };
  };

  const verdict = getVerdict();

  return (
    <>
      <div className="page-header">
        <h2>Chào buổi sáng! ☀️</h2>
        <p>Sẵn sàng khởi động não bộ cho ngày mới</p>
      </div>

      {/* Quick Start */}
      <div className="glass-card" style={{ textAlign: 'center', padding: '48px 32px', marginBottom: '24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(0,240,255,0.06), transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ fontSize: '64px', marginBottom: '16px', animation: 'float 3s ease-in-out infinite' }}>🧠</div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 800, marginBottom: '8px' }}>
          Brain Warm-up
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '15px' }}>
          Chuỗi warm-up 3-7 phút giúp bạn tập trung và sẵn sàng làm việc
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/mode/cognitive" className="btn btn-primary btn-large">
            🧠 Cognitive Mode
          </Link>
          <Link href="/mode/physical" className="btn btn-secondary btn-large">
            💪 Physical Mode
          </Link>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid-4" style={{ marginBottom: '24px' }}>
        <div className="glass-card stat-card">
          <div className="stat-value">{user.streak}</div>
          <div className="stat-label">🔥 Streak</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-value">{user.xp}</div>
          <div className="stat-label">⚡ XP</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-value" style={{ fontSize: '20px' }}>{user.rank}</div>
          <div className="stat-label">🏆 Rank</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-value">{todayGames}</div>
          <div className="stat-label">🎮 Hôm nay</div>
        </div>
      </div>

      {/* XP Progress Bar */}
      <div className="glass-card" style={{ marginBottom: '24px' }}>
        <div className="xp-bar-container">
          <div className="xp-info">
            <span className="current-xp">{user.xp} XP</span>
            <span className="next-rank">
              {nextRank ? `→ ${nextRank.name} (${nextRank.minXP} XP)` : 'Max Rank! 🏆'}
            </span>
          </div>
          <div className="xp-bar">
            <div className="xp-fill" style={{ width: `${Math.min(xpProgress, 100)}%` }} />
          </div>
        </div>
      </div>

      {/* Brain Readiness Score */}
      {lastBrainScore && (
        <div className="glass-card" style={{ marginBottom: '24px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>
            🧠 Brain Readiness Score
          </h3>
          {verdict && (
            <div className={`results-verdict ${verdict.cls}`} style={{ fontSize: '20px', marginBottom: '16px' }}>
              {verdict.text}
            </div>
          )}
          <div className="score-metrics">
            <div className="glass-card metric-item focus">
              <div className="value">{lastBrainScore.focus}</div>
              <div className="label">Focus</div>
            </div>
            <div className="glass-card metric-item reaction">
              <div className="value">{lastBrainScore.reaction}</div>
              <div className="label">Reaction</div>
            </div>
            <div className="glass-card metric-item memory">
              <div className="value">{lastBrainScore.memory}</div>
              <div className="label">Memory</div>
            </div>
            <div className="glass-card metric-item stability">
              <div className="value">{lastBrainScore.stability}</div>
              <div className="label">Stability</div>
            </div>
          </div>
        </div>
      )}

      {/* Mode Selection */}
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, marginBottom: '16px' }}>
        Chọn chế độ
      </h3>
      <div className="grid-2" style={{ marginBottom: '24px' }}>
        <Link href="/mode/cognitive" style={{ textDecoration: 'none' }}>
          <div className="glass-card mode-card cognitive">
            <div className="mode-icon">🧠</div>
            <h3>Cognitive Worker Mode</h3>
            <p>Dành cho lập trình viên, designer, trader, nhà văn. Tập trung vào tư duy logic, trí nhớ, tốc độ xử lý.</p>
            <div className="game-count">🎮 6 mini-games</div>
          </div>
        </Link>
        <Link href="/mode/physical" style={{ textDecoration: 'none' }}>
          <div className="glass-card mode-card physical">
            <div className="mode-icon">💪</div>
            <h3>Physical Worker Mode</h3>
            <p>Dành cho tài xế, kỹ thuật viên, công nhân. Đánh thức phản xạ, tăng tỉnh táo, giảm tai nạn.</p>
            <div className="game-count">🎮 3 mini-games</div>
          </div>
        </Link>
      </div>

      {/* Recent Activity */}
      {gameResults.length > 0 && (
        <div className="glass-card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>
            📋 Hoạt động gần đây
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {gameResults.slice(-5).reverse().map((result, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px 16px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-glass)'
              }}>
                <div>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>{result.gameName || result.gameType}</span>
                  <span style={{ color: 'var(--text-tertiary)', fontSize: '12px', marginLeft: '8px' }}>
                    {new Date(result.timestamp).toLocaleTimeString('vi-VN')}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '16px', fontSize: '13px' }}>
                  {result.score !== undefined && (
                    <span style={{ color: 'var(--accent-cyan)' }}>🎯 {result.score}</span>
                  )}
                  {result.accuracy !== undefined && (
                    <span style={{ color: 'var(--accent-green)' }}>✓ {result.accuracy}%</span>
                  )}
                  {result.xpEarned !== undefined && (
                    <span style={{ color: 'var(--accent-orange)' }}>+{result.xpEarned} XP</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default function HomePage() {
  return (
    <AppShell>
      <DashboardContent />
    </AppShell>
  );
}
