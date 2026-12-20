import { apiClient } from "@/lib/api/client";
import { normalizeApiError } from "@/lib/api/errors";
import type {
  UserDetails,
  UserConnectionTab,
  UserConnectionsPage,
} from "@/types/user";

export const getUserById = async (userId: string): Promise<UserDetails> => {
  const { data } = await apiClient.get<UserDetails>(`/users/${userId}`);

  return data;
};

export const updateAvatar = async (
  file: File,
): Promise<{ avatar: string | null }> => {
  const formData = new FormData();

  formData.append("avatar", file);

  const { data } = await apiClient.patch<{ avatar: string | null }>(
    "/users/me/avatar",
    formData,
  );

  return data;
};

export const followUser = async (userId: string): Promise<void> => {
  await apiClient.post(`/users/${userId}/follow`);
};

export const unfollowUser = async (userId: string): Promise<void> => {
  try {
    await apiClient.delete(`/users/${userId}/follow`);
  } catch (error) {
    const { status, message } = normalizeApiError(error);
    if (status === 404 && message === "Follow relationship not found") return;
    throw error;
  }
};

export const getUserConnections = async (
  userId: string,
  tab: UserConnectionTab,
  page: number,
  limit: number,
  signal?: AbortSignal,
): Promise<UserConnectionsPage> => {
  const { data } = await apiClient.get<UserConnectionsPage>(
    `/users/${userId}/${tab}`,
    {
      params: { page, limit },
      signal,
    },
  );

  return data;
};
