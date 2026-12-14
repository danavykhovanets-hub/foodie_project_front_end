import axios from "axios";

export interface ApiError {
  message: string;
  status: number | null;
}

export const normalizeApiError = (error: unknown): ApiError => {
  if (axios.isAxiosError(error)) {
    return {
      message:
        error.response?.data?.message ??
        error.message ??
        "An unexpected API error occurred.",
      status: error.response?.status ?? null,
    };
  }

  return {
    message:
      error instanceof Error
        ? error.message
        : "An unexpected error occurred.",
    status: null,
  };
};