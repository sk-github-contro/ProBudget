import { create } from 'zustand';

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  bio?: string;
  followersCount: number;
  followingCount: number;
  settings: {
    units: 'metric' | 'imperial';
    weeklyGoal: number;
  };
};

interface UserState {
  user: User | null;
  setUser: (user: User) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
}));
