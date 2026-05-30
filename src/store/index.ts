import { create } from 'zustand';
import { mockUser, mockDashboardStats, mockChartData, mockNotifications } from './mockData';

interface AppState {
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  user: typeof mockUser | null;
  setUser: (user: typeof mockUser | null) => void;
  dashboardStats: typeof mockDashboardStats;
  chartData: typeof mockChartData;
  notifications: typeof mockNotifications;
}

export const useAppStore = create<AppState>((set) => ({
  theme: 'dark', // Dark mode first
  setTheme: (theme) => {
    set({ theme });
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  },
  user: mockUser,
  setUser: (user) => set({ user }),
  dashboardStats: mockDashboardStats,
  chartData: mockChartData,
  notifications: mockNotifications,
}));
