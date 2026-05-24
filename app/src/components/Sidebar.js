'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', icon: '🏠', label: 'Dashboard' },
  { href: '/mode/cognitive', icon: '🧠', label: 'Cognitive Mode' },
  { href: '/mode/physical', icon: '💪', label: 'Physical Mode' },
  { href: '/progress', icon: '📊', label: 'Tiến độ' },
  { href: '/profile', icon: '👤', label: 'Hồ sơ' },
];

export default function Sidebar({ streak = 0, sidebarOpen, onClose }) {
  const pathname = usePathname();

  return (
    <>
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'visible' : ''}`}
        onClick={onClose}
      />
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">⚡</div>
          <h1>Brain Warmup</h1>
        </div>

        <nav className="sidebar-nav">
          <span className="nav-section-label">Menu chính</span>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-item ${pathname === item.href ? 'active' : ''}`}
              onClick={onClose}
            >
              <span className="icon">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}

          <span className="nav-section-label" style={{ marginTop: '16px' }}>
            Mini-Games
          </span>
          <Link href="/mode/cognitive" className={`nav-item ${pathname?.startsWith('/game/reaction') || pathname?.startsWith('/game/context') || pathname?.startsWith('/game/memory') || pathname?.startsWith('/game/focus') || pathname?.startsWith('/game/typing') || pathname?.startsWith('/game/logic') || pathname?.startsWith('/game/breathing') ? 'active' : ''}`} onClick={onClose}>
            <span className="icon">🎯</span>
            <span>Cognitive Games</span>
          </Link>
          <Link href="/mode/physical" className={`nav-item ${pathname?.startsWith('/game/peripheral') || pathname?.startsWith('/game/hazard') || pathname?.startsWith('/game/coordination') || pathname?.startsWith('/game/decision') || pathname?.startsWith('/game/body') || pathname?.startsWith('/game/audio') ? 'active' : ''}`} onClick={onClose}>
            <span className="icon">⚡</span>
            <span>Physical Games</span>
          </Link>
        </nav>

        <div className="sidebar-footer">
          <div className="streak-badge">
            <span>🔥</span>
            <span>{streak} ngày streak</span>
          </div>
        </div>
      </aside>
    </>
  );
}
