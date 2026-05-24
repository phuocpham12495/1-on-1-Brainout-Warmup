'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import { AppProvider, useApp } from './AppProvider';

function AppShellInner({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useApp();

  return (
    <div className="app-layout">
      <button
        className="mobile-menu-btn"
        onClick={() => setSidebarOpen(true)}
        aria-label="Menu"
      >
        ☰
      </button>
      <Sidebar
        streak={user.streak}
        sidebarOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <main className="main-content">{children}</main>
    </div>
  );
}

export default function AppShell({ children }) {
  return (
    <AppProvider>
      <AppShellInner>{children}</AppShellInner>
    </AppProvider>
  );
}
