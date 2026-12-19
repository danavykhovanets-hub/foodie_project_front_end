"use client";

import { useQuery } from "@tanstack/react-query";

import { getUserConnections } from "@/services/userService";
import { useAuthStore } from "@/store";

import type { UserConnectionTab, UserConnectionsPage } from "@/types/user";

const USERS_PER_PAGE = 5;

export function useProfileUsers(
  profileId: string,
  tab: UserConnectionTab,
  page: number,
) {
  const currentUserId = useAuthStore((state) => state.user?.id);

  const isOwnProfile = currentUserId === profileId;

  const query = useQuery<UserConnectionsPage>({
    queryKey: ["users", "connections", profileId, tab, page],

    queryFn: ({ signal }) =>
      getUserConnections(profileId, tab, page, USERS_PER_PAGE, signal),

    enabled: Boolean(
      currentUserId && profileId && (tab === "followers" || isOwnProfile),
    ),

    meta: {
      requiresAuth: true,
    },
  });

  return {
    ...query,
    isOwnProfile,
  };
}
