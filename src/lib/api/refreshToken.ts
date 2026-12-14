
import axios from "axios";

import { apiClient } from "./client";
import { useAuthStore } from "@/store/authStore";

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
      .post<RefreshResponse>(
        "/auth/refresh",
        undefined,
        {
          baseURL: apiClient.defaults.baseURL,
          withCredentials: true,
        },
      )
      .then(({ data }) => {
        useAuthStore.getState().setAccessToken(data.accessToken);
        return data.accessToken;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};
