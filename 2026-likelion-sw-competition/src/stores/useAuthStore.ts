import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'guest' | 'member' | 'admin';

export interface User {
  id: string;
  name: string;
  /** 소속 (초등학생 · 중학생 · 고등학생 · 대학생 · 교원 · 학부모) */
  affiliation: string;
  role: Exclude<UserRole, 'guest'>;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  login: (user: User, accessToken: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      login: (user, accessToken) => set({ user, accessToken }),
      logout: () => set({ user: null, accessToken: null }),
    }),
    { name: 'yeonhwa-auth' },
  ),
);

/** 로그인 여부만 필요할 때 쓰는 셀렉터 훅 */
export const useIsLoggedIn = () => useAuthStore((state) => state.user !== null);
