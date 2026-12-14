import { create } from "zustand";
import type { UserData } from "@/types/user";

export interface AuthState {
  accessToken: string | null;
  user: UserData | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  setAccessToken: (token: string | null) => void;
  setIsLoading: (status: boolean) => void;

  setAuth: (accessToken: string, user: UserData) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  user: null,
  isAuthenticated: false,
  isLoading: false,

  setAccessToken: (accessToken) => set({ accessToken }),
  setIsLoading: (isLoading) => set({ isLoading }),

  setAuth: (accessToken, user) =>
    set({
      accessToken,
      user,
      isAuthenticated: true,
    }),

  clearAuth: () =>
    set({
      accessToken: null,
      user: null,
      isAuthenticated: false,
    }),
}));
