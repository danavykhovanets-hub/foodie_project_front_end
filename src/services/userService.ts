import { apiClient } from "@/lib/api/client";
import type { UserDetails } from "@/types/user";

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
  await apiClient.delete(`/users/${userId}/follow`);
};
