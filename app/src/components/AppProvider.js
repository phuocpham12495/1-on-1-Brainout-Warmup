'use client';

import { useState, useEffect, createContext, useContext } from 'react';

const AppContext = createContext(null);

const INITIAL_STATE = {
  user: {
    username: 'Player',
    xp: 0,
    rank: 'Newbie',
    streak: 0,
    lastStreakDate: null,
    achievements: [],
  },
  sessions: [],
  gameResults: [],
  lastBrainScore: null,
};

const RANKS = [
  { name: 'Newbie', minXP: 0 },
  { name: 'Focus Level 1', minXP: 100 },
  { name: 'Focus Level 2', minXP: 300 },
  { name: 'Focus Level 3', minXP: 600 },
  { name: 'Reflex Rank 1', minXP: 1000 },
  { name: 'Reflex Rank 2', minXP: 1500 },
  { name: 'Reflex Rank 3', minXP: 2200 },
  { name: 'Flow Master', minXP: 3000 },
  { name: 'Brain Champion', minXP: 5000 },
];

function getRank(xp) {
  let rank = RANKS[0];
  for (const r of RANKS) {
    if (xp >= r.minXP) rank = r;
  }
  return rank;
}

function getNextRank(xp) {
  for (const r of RANKS) {
    if (xp < r.minXP) return r;
  }
  return null;
}

export function AppProvider({ children }) {
  const [state, setState] = useState(INITIAL_STATE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('brainWarmupState');
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved state', e);
      }
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem('brainWarmupState', JSON.stringify(state));
    }
  }, [state, loaded]);

  const addXP = (amount) => {
    setState((prev) => {
      const newXP = prev.user.xp + amount;
      const newRank = getRank(newXP);
      return {
        ...prev,
        user: { ...prev.user, xp: newXP, rank: newRank.name },
      };
    });
  };

  const updateStreak = () => {
    setState((prev) => {
      const today = new Date().toDateString();
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      let newStreak = prev.user.streak;

      if (prev.user.lastStreakDate === today) return prev;
      if (prev.user.lastStreakDate === yesterday) {
        newStreak += 1;
      } else {
        newStreak = 1;
      }

      return {
        ...prev,
        user: { ...prev.user, streak: newStreak, lastStreakDate: today },
      };
    });
  };

  const saveGameResult = (result) => {
    setState((prev) => ({
      ...prev,
      gameResults: [...prev.gameResults, { ...result, timestamp: Date.now() }],
    }));
  };

  const saveBrainScore = (score) => {
    setState((prev) => ({
      ...prev,
      lastBrainScore: { ...score, timestamp: Date.now() },
      sessions: [
        ...prev.sessions,
        { ...score, timestamp: Date.now() },
      ],
    }));
  };

  const value = {
    ...state,
    loaded,
    addXP,
    updateStreak,
    saveGameResult,
    saveBrainScore,
    getRank: () => getRank(state.user.xp),
    getNextRank: () => getNextRank(state.user.xp),
    RANKS,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
