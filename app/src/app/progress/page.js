'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import AppShell from '@/components/AppShell';
import { useApp } from '@/components/AppProvider';

function ProgressContent() {
  const { gameResults, sessions, loaded } = useApp();
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);
  const accuracyChartRef = useRef(null);
  const accuracyChartInstanceRef = useRef(null);

  useEffect(() => {
    if (!loaded || typeof window === 'undefined') return;

    const loadChart = async () => {
      const { Chart, registerables } = await import('chart.js');
      Chart.register(...registerables);

      // Score over time chart
      if (chartRef.current) {
        if (chartInstanceRef.current) chartInstanceRef.current.destroy();

        const last20 = gameResults.slice(-20);
        const labels = last20.map((r, i) => {
          const d = new Date(r.timestamp);
          return d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
        });
        const scores = last20.map((r) => r.score || 0);

        chartInstanceRef.current = new Chart(chartRef.current, {
          type: 'line',
          data: {
            labels,
            datasets: [
              {
                label: 'Điểm số',
                data: scores,
                borderColor: '#00f0ff',
                backgroundColor: 'rgba(0,240,255,0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 2,
                pointBackgroundColor: '#00f0ff',
                pointBorderColor: '#00f0ff',
                pointRadius: 4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { labels: { color: 'rgba(240,240,248,0.6)' } },
            },
            scales: {
              x: {
                ticks: { color: 'rgba(240,240,248,0.35)' },
                grid: { color: 'rgba(255,255,255,0.04)' },
              },
              y: {
                ticks: { color: 'rgba(240,240,248,0.35)' },
                grid: { color: 'rgba(255,255,255,0.04)' },
              },
            },
          },
        });
      }

      // Accuracy chart
      if (accuracyChartRef.current) {
        if (accuracyChartInstanceRef.current) accuracyChartInstanceRef.current.destroy();

        const last20 = gameResults.slice(-20).filter(r => r.accuracy !== undefined);
        const labels = last20.map((r) => {
          const d = new Date(r.timestamp);
          return d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
        });
        const accs = last20.map((r) => r.accuracy || 0);

        accuracyChartInstanceRef.current = new Chart(accuracyChartRef.current, {
          type: 'bar',
          data: {
            labels,
            datasets: [
              {
                label: 'Độ chính xác (%)',
                data: accs,
                backgroundColor: 'rgba(168,85,247,0.4)',
                borderColor: '#a855f7',
                borderWidth: 1,
                borderRadius: 4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { labels: { color: 'rgba(240,240,248,0.6)' } },
            },
            scales: {
              x: {
                ticks: { color: 'rgba(240,240,248,0.35)' },
                grid: { color: 'rgba(255,255,255,0.04)' },
              },
              y: {
                ticks: { color: 'rgba(240,240,248,0.35)' },
                grid: { color: 'rgba(255,255,255,0.04)' },
                min: 0,
                max: 100,
              },
            },
          },
        });
      }
    };

    loadChart();

    return () => {
      if (chartInstanceRef.current) chartInstanceRef.current.destroy();
      if (accuracyChartInstanceRef.current) accuracyChartInstanceRef.current.destroy();
    };
  }, [gameResults, loaded]);

  if (!loaded) return null;

  // Calculate stats per game type
  const gameStats = {};
  gameResults.forEach((r) => {
    const type = r.gameType || r.gameName;
    if (!gameStats[type]) {
      gameStats[type] = { count: 0, totalScore: 0, totalAccuracy: 0, accCount: 0 };
    }
    gameStats[type].count++;
    gameStats[type].totalScore += r.score || 0;
    if (r.accuracy !== undefined) {
      gameStats[type].totalAccuracy += r.accuracy;
      gameStats[type].accCount++;
    }
  });

  const totalGames = gameResults.length;
  const avgScore = totalGames > 0
    ? Math.round(gameResults.reduce((s, r) => s + (r.score || 0), 0) / totalGames)
    : 0;
  const avgAccuracy = gameResults.filter(r => r.accuracy !== undefined).length > 0
    ? Math.round(
        gameResults.filter(r => r.accuracy !== undefined)
          .reduce((s, r) => s + r.accuracy, 0) / gameResults.filter(r => r.accuracy !== undefined).length
      )
    : 0;

  return (
    <>
      <div className="page-header">
        <Link href="/" style={{ color: 'var(--text-secondary)', fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          ← Dashboard
        </Link>
        <h2>📊 Tiến độ & Thống kê</h2>
        <p>Theo dõi sự cải thiện của bạn qua thời gian</p>
      </div>

      {/* Summary Stats */}
      <div className="grid-4" style={{ marginBottom: '24px' }}>
        <div className="glass-card stat-card">
          <div className="stat-value">{totalGames}</div>
          <div className="stat-label">Tổng game</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-value">{avgScore}</div>
          <div className="stat-label">Điểm TB</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-value">{avgAccuracy}%</div>
          <div className="stat-label">Chính xác TB</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-value">{sessions.length}</div>
          <div className="stat-label">Phiên warmup</div>
        </div>
      </div>

      {/* Score Chart */}
      <div className="glass-card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>
          📈 Điểm số theo thời gian
        </h3>
        <div className="chart-container">
          <canvas ref={chartRef} />
        </div>
        {gameResults.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--text-tertiary)', padding: '40px' }}>
            Chưa có dữ liệu. Hãy chơi game để xem thống kê! 🎮
          </p>
        )}
      </div>

      {/* Accuracy Chart */}
      <div className="glass-card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>
          🎯 Độ chính xác
        </h3>
        <div className="chart-container">
          <canvas ref={accuracyChartRef} />
        </div>
        {gameResults.filter(r => r.accuracy !== undefined).length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--text-tertiary)', padding: '40px' }}>
            Chưa có dữ liệu accuracy. 🎯
          </p>
        )}
      </div>

      {/* Per-Game Stats */}
      {Object.keys(gameStats).length > 0 && (
        <div className="glass-card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>
            🎮 Thống kê theo game
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {Object.entries(gameStats).map(([type, stats]) => (
              <div key={type} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px 16px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-glass)',
              }}>
                <span style={{ fontWeight: 600, fontSize: '14px' }}>{type}</span>
                <div style={{ display: 'flex', gap: '16px', fontSize: '13px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {stats.count} lần
                  </span>
                  <span style={{ color: 'var(--accent-cyan)' }}>
                    TB: {Math.round(stats.totalScore / stats.count)}
                  </span>
                  {stats.accCount > 0 && (
                    <span style={{ color: 'var(--accent-green)' }}>
                      {Math.round(stats.totalAccuracy / stats.accCount)}%
                    </span>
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

export default function ProgressPage() {
  return (
    <AppShell>
      <ProgressContent />
    </AppShell>
  );
}
