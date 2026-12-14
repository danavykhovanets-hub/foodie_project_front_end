import axios from "axios";

const envBaseUrl = process.env.NEXT_PUBLIC_API_URL;
if (!envBaseUrl) {
  throw new Error("Backend url is not provided.");
}

export const apiClient = axios.create({
  baseURL: envBaseUrl,
  withCredentials: true,
});
