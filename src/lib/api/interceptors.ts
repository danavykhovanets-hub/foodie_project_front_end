import axios, {
  type InternalAxiosRequestConfig,
  type AxiosResponse,
} from "axios";

import { apiClient } from "./client";
import { refreshAccessToken } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";

const requestInterceptor = (config: InternalAxiosRequestConfig) => {
  const accessToken = useAuthStore.getState().accessToken;

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
};

const responseErrorInterceptor = async (
  error: unknown,
  onSessionExpired: () => void,
) => {
  if (!axios.isAxiosError(error)) {
    return Promise.reject(error);
  }

  const originalRequest = error.config;

  if (
    error.response?.status !== 401 ||
    !originalRequest ||
    originalRequest._isRetry ||
    /\/auth\/(login|register|refresh|logout)\/?$/.test(
      originalRequest.url ?? "",
    )
  ) {
    return Promise.reject(error);
  }

  originalRequest._isRetry = true;

  try {
    const newAccessToken = await refreshAccessToken();

    useAuthStore.getState().setAccessToken(newAccessToken);

    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

    return apiClient(originalRequest);
  } catch (refreshError) {
    if (
      axios.isAxiosError(refreshError) &&
      refreshError.response?.status === 401
    ) {
      onSessionExpired();
    }

    return Promise.reject(refreshError);
  }
};

const responseAccessTokenInterceptor = (response: AxiosResponse) => {
  if (!/\/auth\/(login|register|refresh)\/?$/.test(response.config.url ?? "")) {
    return response;
  }

  const accessToken = response.data?.accessToken;

  if (accessToken) {
    useAuthStore.getState().setAccessToken(accessToken);
  }

  return response;
};

export const setupInterceptors = (onSessionExpired: () => void) => {
  apiClient.interceptors.request.use(requestInterceptor);

  apiClient.interceptors.response.use(responseAccessTokenInterceptor, (error) =>
    responseErrorInterceptor(error, onSessionExpired),
  );
};
