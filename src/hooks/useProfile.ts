"use client";

import { useQuery } from "@tanstack/react-query";

import { getCurrentUser } from "@/services/authService";
import { getUserById } from "@/services/userService";
import { useAuthStore } from "@/store";

import type { UserData, UserDetails } from "@/types/user";

export function useProfile(profileId: string) {
  const currentUserId = useAuthStore((state) => state.user?.id);

  const isOwnProfile = currentUserId === profileId;

  const query = useQuery<UserData | UserDetails>({
    queryKey: isOwnProfile ? ["currentUser"] : ["users", "profile", profileId],

    queryFn: () => (isOwnProfile ? getCurrentUser() : getUserById(profileId)),

    enabled: Boolean(currentUserId && profileId),

    meta: {
      requiresAuth: true,
    },
  });

  return {
    ...query,
    isOwnProfile,
  };
}
