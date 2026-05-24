'use client';

import Link from 'next/link';
import { use } from 'react';
import AppShell from '@/components/AppShell';

const MODES = {
  cognitive: {
    title: 'Cognitive Worker Mode',
    subtitle: 'Rèn luyện tư duy, trí nhớ, tốc độ xử lý và khả năng tập trung',
    icon: '🧠',
    color: 'cyan',
    games: [
      {
        id: 'reaction-grid',
        name: 'Reaction Grid',
        icon: '⚡',
        desc: 'Bấm nhanh vào ô sáng, cẩn thận fake target và màu gây nhiễu',
        tags: ['Phản xạ', 'Tốc độ'],
        color: 'rgba(0,240,255,0.1)',
        borderColor: 'rgba(0,240,255,0.2)',
      },
      {
        id: 'context-switching',
        name: 'Context Switching',
        icon: '🔄',
        desc: 'Số → cộng, chữ → đọc ngược, symbol → bỏ qua. Rèn đa nhiệm!',
        tags: ['Đa nhiệm', 'Tốc độ'],
        color: 'rgba(168,85,247,0.1)',
        borderColor: 'rgba(168,85,247,0.2)',
      },
      {
        id: 'working-memory',
        name: 'Working Memory',
        icon: '🧩',
        desc: 'Ghi nhớ chuỗi số, pattern và vị trí. Tăng cường trí nhớ ngắn hạn',
        tags: ['Trí nhớ', 'Tập trung'],
        color: 'rgba(236,72,153,0.1)',
        borderColor: 'rgba(236,72,153,0.2)',
      },
      {
        id: 'focus-tracking',
        name: 'Focus Tracking',
        icon: '👁️',
        desc: 'Theo dõi chấm di chuyển và click đúng thời điểm. Giảm xao nhãng',
        tags: ['Tập trung', 'Mắt'],
        color: 'rgba(16,185,129,0.1)',
        borderColor: 'rgba(16,185,129,0.2)',
      },
      {
        id: 'typing-sprint',
        name: 'Typing Precision Sprint',
        icon: '⌨️',
        desc: 'Gõ lại code, command, thuật ngữ trong 30 giây. Tăng WPM!',
        tags: ['Tốc độ', 'Chính xác'],
        color: 'rgba(59,130,246,0.1)',
        borderColor: 'rgba(59,130,246,0.2)',
      },
      {
        id: 'logic-spark',
        name: 'Logic Spark',
        icon: '💡',
        desc: 'Mini puzzle: tìm pattern, sequence, bug finding trong 10-20 giây',
        tags: ['Logic', 'Tư duy'],
        color: 'rgba(245,158,11,0.1)',
        borderColor: 'rgba(245,158,11,0.2)',
      },
    ],
  },
  physical: {
    title: 'Physical Worker Mode',
    subtitle: 'Đánh thức phản xạ, tăng tỉnh táo, giảm tai nạn lao động',
    icon: '💪',
    color: 'orange',
    games: [
      {
        id: 'peripheral-vision',
        name: 'Peripheral Vision Test',
        icon: '👀',
        desc: 'Object xuất hiện ở mép màn hình. Tap nhanh để rèn luyện quan sát ngoại vi',
        tags: ['Quan sát', 'Phản xạ'],
        color: 'rgba(245,158,11,0.1)',
        borderColor: 'rgba(245,158,11,0.2)',
      },
      {
        id: 'hand-coordination',
        name: 'Hand Coordination',
        icon: '🤲',
        desc: 'Drag, rotate, timing, giữ thăng bằng. Phối hợp tay-mắt',
        tags: ['Phối hợp', 'Tay-mắt'],
        color: 'rgba(16,185,129,0.1)',
        borderColor: 'rgba(16,185,129,0.2)',
      },
      {
        id: 'body-activation',
        name: 'Breathing + Body Activation',
        icon: '🧘',
        desc: 'Hít thở, xoay cổ tay, cổ, vai, mắt. Kích hoạt cơ thể',
        tags: ['Thể chất', 'Kích hoạt'],
        color: 'rgba(168,85,247,0.1)',
        borderColor: 'rgba(168,85,247,0.2)',
      },
    ],
  },
};

function ModeContent({ mode }) {
  const modeData = MODES[mode];

  if (!modeData) {
    return (
      <div className="page-header">
        <h2>Chế độ không tồn tại</h2>
        <Link href="/" className="btn btn-secondary">← Về Dashboard</Link>
      </div>
    );
  }

  return (
    <>
      <div className="page-header">
        <Link href="/" style={{ color: 'var(--text-secondary)', fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          ← Dashboard
        </Link>
        <h2>{modeData.icon} {modeData.title}</h2>
        <p>{modeData.subtitle}</p>
      </div>

      {/* Start Warmup Banner */}
      <div className="glass-card" style={{
        textAlign: 'center', padding: '32px', marginBottom: '24px',
        background: mode === 'cognitive'
          ? 'radial-gradient(circle at 50% 50%, rgba(0,240,255,0.06), transparent 70%)'
          : 'radial-gradient(circle at 50% 50%, rgba(245,158,11,0.06), transparent 70%)',
      }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>
          🚀 Bắt đầu Warm-up
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>
          Chọn một game bên dưới hoặc để AI gợi ý chuỗi warm-up phù hợp
        </p>
        <Link
          href={`/game/${modeData.games[0].id}`}
          className="btn btn-primary btn-large"
        >
          ⚡ Bắt đầu ngay
        </Link>
      </div>

      {/* Game Grid */}
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>
        🎮 Mini-Games ({modeData.games.length})
      </h3>
      <div className="grid-3">
        {modeData.games.map((game) => (
          <Link key={game.id} href={`/game/${game.id}`} style={{ textDecoration: 'none' }}>
            <div className="glass-card game-card">
              <div
                className="game-icon"
                style={{ background: game.color, border: `1px solid ${game.borderColor}` }}
              >
                {game.icon}
              </div>
              <h4>{game.name}</h4>
              <p>{game.desc}</p>
              <div className="game-meta">
                {game.tags.map((tag) => (
                  <span key={tag} className="game-tag">{tag}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export default function ModePage({ params }) {
  const resolvedParams = use(params);
  return (
    <AppShell>
      <ModeContent mode={resolvedParams.mode} />
    </AppShell>
  );
}
