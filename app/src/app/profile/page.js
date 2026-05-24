'use client';

import Link from 'next/link';
import AppShell from '@/components/AppShell';
import { useApp } from '@/components/AppProvider';

const RANK_COLORS = {
  'Newbie': '#64748b',
  'Focus Level 1': '#3b82f6',
  'Focus Level 2': '#6366f1',
  'Focus Level 3': '#8b5cf6',
  'Reflex Rank 1': '#a855f7',
  'Reflex Rank 2': '#d946ef',
  'Reflex Rank 3': '#ec4899',
  'Flow Master': '#f59e0b',
  'Brain Champion': '#00f0ff',
};

const RANK_ICONS = {
  'Newbie': '🌱',
  'Focus Level 1': '🔵',
  'Focus Level 2': '🟣',
  'Focus Level 3': '💎',
  'Reflex Rank 1': '⚡',
  'Reflex Rank 2': '🔥',
  'Reflex Rank 3': '💫',
  'Flow Master': '🏆',
  'Brain Champion': '👑',
};

function ProfileContent() {
  const { user, gameResults, sessions, getNextRank, RANKS, loaded } = useApp();

  if (!loaded) return null;

  const nextRank = getNextRank();
  const currentRankIdx = RANKS.findIndex((r) => r.name === user.rank);
  const currentRankObj = RANKS[currentRankIdx] || RANKS[0];
  const xpForCurrent = currentRankObj.minXP;
  const xpForNext = nextRank ? nextRank.minXP : currentRankObj.minXP;
  const xpProgress = nextRank
    ? ((user.xp - xpForCurrent) / (xpForNext - xpForCurrent)) * 100
    : 100;

  // Calculate achievements
  const achievements = [];
  if (user.streak >= 3) achievements.push({ icon: '🔥', name: '3 ngày liên tiếp', desc: 'Duy trì streak 3 ngày' });
  if (user.streak >= 7) achievements.push({ icon: '🌟', name: '1 tuần không nghỉ', desc: 'Streak 7 ngày liên tiếp' });
  if (user.streak >= 30) achievements.push({ icon: '👑', name: 'Tháng hoàn hảo', desc: 'Streak 30 ngày liên tiếp' });
  if (gameResults.length >= 10) achievements.push({ icon: '🎮', name: 'Game thủ', desc: 'Hoàn thành 10 game' });
  if (gameResults.length >= 50) achievements.push({ icon: '💪', name: 'Chiến binh', desc: 'Hoàn thành 50 game' });
  if (gameResults.length >= 100) achievements.push({ icon: '🏆', name: 'Huyền thoại', desc: 'Hoàn thành 100 game' });
  const perfectGames = gameResults.filter((r) => r.accuracy === 100).length;
  if (perfectGames >= 1) achievements.push({ icon: '✨', name: 'Hoàn hảo', desc: 'Đạt 100% accuracy trong 1 game' });
  if (perfectGames >= 5) achievements.push({ icon: '💎', name: 'Kim cương', desc: 'Đạt 100% accuracy 5 lần' });
  if (user.xp >= 1000) achievements.push({ icon: '⚡', name: 'Power Player', desc: 'Đạt 1000 XP' });
  if (user.xp >= 5000) achievements.push({ icon: '🌟', name: 'Brain Champion', desc: 'Đạt 5000 XP' });

  // Unique game types played
  const uniqueGames = new Set(gameResults.map((r) => r.gameType || r.gameName)).size;

  return (
    <>
      <div className="page-header">
        <Link href="/" style={{ color: 'var(--text-secondary)', fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          ← Dashboard
        </Link>
        <h2>👤 Hồ sơ</h2>
        <p>Xem thành tích và tiến trình của bạn</p>
      </div>

      {/* Profile Card */}
      <div className="glass-card" style={{ textAlign: 'center', padding: '48px 32px', marginBottom: '24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 30%, ${RANK_COLORS[user.rank] || '#64748b'}22, transparent 60%)`, pointerEvents: 'none' }} />
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>
          {RANK_ICONS[user.rank] || '🌱'}
        </div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>
          {user.username}
        </h3>
        <div className="rank-badge" style={{ margin: '0 auto 24px', borderColor: `${RANK_COLORS[user.rank] || '#64748b'}55`, background: `${RANK_COLORS[user.rank] || '#64748b'}22`, color: RANK_COLORS[user.rank] || '#64748b' }}>
          {RANK_ICONS[user.rank] || '🌱'} {user.rank}
        </div>

        {/* XP Progress */}
        <div className="xp-bar-container" style={{ maxWidth: '400px', margin: '0 auto' }}>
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

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: '24px' }}>
        <div className="glass-card stat-card">
          <div className="stat-value">{user.streak}</div>
          <div className="stat-label">🔥 Streak</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-value">{gameResults.length}</div>
          <div className="stat-label">🎮 Games</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-value">{uniqueGames}</div>
          <div className="stat-label">🎯 Unique</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-value">{perfectGames}</div>
          <div className="stat-label">✨ Perfect</div>
        </div>
      </div>

      {/* Rank Roadmap */}
      <div className="glass-card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>
          🏆 Lộ trình Rank
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {RANKS.map((rank) => {
            const isUnlocked = user.xp >= rank.minXP;
            const isCurrent = user.rank === rank.name;
            return (
              <div
                key={rank.name}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '12px 16px',
                  background: isCurrent ? `${RANK_COLORS[rank.name] || '#64748b'}15` : 'var(--bg-glass)',
                  border: `1px solid ${isCurrent ? `${RANK_COLORS[rank.name] || '#64748b'}40` : 'var(--border-glass)'}`,
                  borderRadius: 'var(--radius-md)',
                  opacity: isUnlocked ? 1 : 0.4,
                }}
              >
                <span style={{ fontSize: '20px' }}>{RANK_ICONS[rank.name] || '🌱'}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '14px', color: isUnlocked ? RANK_COLORS[rank.name] : 'var(--text-tertiary)' }}>
                    {rank.name}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>{rank.minXP} XP</div>
                </div>
                {isCurrent && (
                  <span style={{ fontSize: '11px', fontWeight: 700, color: RANK_COLORS[rank.name], textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Hiện tại
                  </span>
                )}
                {isUnlocked && !isCurrent && (
                  <span style={{ fontSize: '14px' }}>✅</span>
                )}
                {!isUnlocked && (
                  <span style={{ fontSize: '14px' }}>🔒</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievements */}
      <div className="glass-card">
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>
          🏅 Thành tích ({achievements.length})
        </h3>
        {achievements.length === 0 ? (
          <p style={{ color: 'var(--text-tertiary)', textAlign: 'center', padding: '32px' }}>
            Chưa có thành tích. Hãy bắt đầu warm-up! 🚀
          </p>
        ) : (
          <div className="grid-3">
            {achievements.map((ach, i) => (
              <div key={i} className="glass-card" style={{ textAlign: 'center', padding: '16px' }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>{ach.icon}</div>
                <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>{ach.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{ach.desc}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default function ProfilePage() {
  return (
    <AppShell>
      <ProfileContent />
    </AppShell>
  );
}
