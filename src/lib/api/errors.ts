import axios from "axios";

export class CurrentUserFetchError extends Error {
  constructor(cause: unknown, type: "signIn" | "signUp") {
    super(
      `${type === "signIn" ? "Signed in" : "Registered"} successfully, but couldn't load your profile. Please try to sign in again or refresh the page.`,
      {
        cause,
      },
    );

    this.name = "CurrentUserFetchError";
  }
}

export interface ApiError {
  message: string;
  status: number | null;
}

export const normalizeApiError = (error: unknown): ApiError => {
  if (axios.isAxiosError(error)) {
    const responseData = error.response?.data;
    const serverMessage = responseData?.error ?? responseData?.message;

    return {
      message:
        typeof serverMessage === "string"
          ? serverMessage
          : error.message || "An unexpected API error occurred.",
      status: error.response?.status ?? null,
    };
  }

  return {
    message:
      error instanceof Error ? error.message : "An unexpected error occurred.",
    status: null,
  };
};
