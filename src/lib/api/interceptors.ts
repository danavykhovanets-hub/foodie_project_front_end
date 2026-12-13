import axios, { type InternalAxiosRequestConfig, type AxiosResponse  } from "axios";

import { apiClient } from "./client";
import { refreshAccessToken } from "./refreshToken";
import { useAuthStore } from "@/store/authStore";

const requestInterceptor = (config: InternalAxiosRequestConfig) => {
  const accessToken = useAuthStore.getState().accessToken;

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
};

const responseErrorInterceptor = async (error: unknown) => {
  if (!axios.isAxiosError(error)) {
    return Promise.reject(error);
  }

  const originalRequest = error.config;

  if (
    error.response?.status !== 401 ||
    !originalRequest ||
    originalRequest._isRetry ||
    /\/auth\/(login|register|refresh|logout)\/?$/.test(originalRequest.url ?? "")
  ) {
    return Promise.reject(error);
  }

  originalRequest._isRetry = true;

  try {
    const newAccessToken = await refreshAccessToken();

    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

    return apiClient(originalRequest);
  } catch (refreshError) {
    if (
      axios.isAxiosError(refreshError) &&
      refreshError.response?.status === 401
    ) {
      useAuthStore.getState().clearAccessToken();
    }

    return Promise.reject(refreshError);
  }
};

const responseAccessTokenInterceptor = async (response: AxiosResponse) => {
  if (!/\/auth\/(login|register|refresh)\/?$/.test(response.config.url ?? "")) {
    return response;
  }

  const obtainedAccessToken = response.data?.accessToken;

  if (obtainedAccessToken) {
    useAuthStore.getState().setAccessToken(obtainedAccessToken);
  }

  return response;
};


apiClient.interceptors.request.use(requestInterceptor);
apiClient.interceptors.response.use(
  responseAccessTokenInterceptor,
  responseErrorInterceptor,
);