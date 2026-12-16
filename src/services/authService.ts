import axios from "axios";
import type { QueryClient } from "@tanstack/react-query";

import { RECIPE_DRAFT_KEY } from "@/constants/localStorage";

import { apiClient } from "@/lib/api/client";

import { useAuthStore } from "@/store/authStore";

import type { UserData } from "@/types/user";
import type {
  SignInFormValues,
  SignUpFormValues,
  AuthResponse,
} from "@/types/auth";

interface RefreshResponse {
  accessToken: string;
}

/**
 * This sprevents the refresh request from going through the same interceptors
 * and potentially triggering a refresh loop. Works as follows:
- First request creates the refresh Promise.
- Other requests reuse the existing Promise.
- All receive the same new access token.
- finally() resets the Promise after success or failure, allowing future refresh attempts.
 */
let refreshPromise: Promise<string> | null = null;

export const refreshAccessToken = (): Promise<string> => {
  if (!refreshPromise) {
    refreshPromise = axios
      .post<RefreshResponse>("/auth/refresh", undefined, {
        baseURL: apiClient.defaults.baseURL,
        withCredentials: true,
      })
      .then(({ data }) => data.accessToken)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

export const getCurrentUser = async (): Promise<UserData> => {
  const { data } = await apiClient.get<UserData>("/users/me");

  return data;
};

export const register = async (
  formData: SignUpFormValues,
): Promise<AuthResponse> => {
  const { data } = await apiClient.post<AuthResponse>(
    "/auth/register",
    formData,
  );

  return data;
};

export const login = async (
  formData: SignInFormValues,
): Promise<AuthResponse> => {
  const { data } = await apiClient.post<AuthResponse>("/auth/login", formData);

  return data;
};

export const logout = async (): Promise<void> => {
  await apiClient.post("/auth/logout");
};

export const resetUserSession = (queryClient: QueryClient) => {
  useAuthStore.getState().clearAuth();

  // TODO: Clear other user-specific Zustand stores when they are introduced.

  queryClient.removeQueries({
    predicate: (query) => query.meta?.requiresAuth === true,
  });

  // TODO: Clear the persisted Add Recipe draft when its storage key is introduced.
  localStorage.removeItem(RECIPE_DRAFT_KEY);
};
