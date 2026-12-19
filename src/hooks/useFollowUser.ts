"use client";

import {
  useIsMutating,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

import { followUser, unfollowUser } from "@/services/userService";

import { normalizeApiError } from "@/lib/api";
import { useAuthStore } from "@/store";

import type { UserData, UserConnectionsPage } from "@/types/user";

function removeConnection(
  previous: UserConnectionsPage | undefined,
  userId: string,
): UserConnectionsPage | undefined {
  if (!previous || !previous.data.some((user) => user.id === userId)) {
    return previous;
  }

  const total = Math.max(0, previous.pagination.total - 1);

  return {
    ...previous,

    data: previous.data.filter((user) => user.id !== userId),

    pagination: {
      ...previous.pagination,
      total,
      totalPages: Math.ceil(total / previous.pagination.perPage),
    },
  };
}

export function useFollowUser(targetId: string) {
  const queryClient = useQueryClient();

  const currentUserId = useAuthStore((state) => state.user?.id);

  const isFollowing = useAuthStore(
    (state) => state.user?.followingIds?.includes(targetId) ?? false,
  );

  const mutationKey = ["users", "follow", currentUserId, targetId];

  const activeMutations = useIsMutating({
    mutationKey,
    exact: true,
  });

  const mutation = useMutation({
    mutationKey,
    networkMode: "always",

    mutationFn: async (remove: boolean) => {
      const currentUser = useAuthStore.getState().user;

      if (
        !currentUser ||
        currentUser.id !== currentUserId ||
        currentUser.id === targetId
      ) {
        throw new Error("Invalid follow action");
      }

      if (remove) {
        await unfollowUser(targetId);
      } else {
        await followUser(targetId);
      }
    },

    onSuccess: async (_, remove) => {
      const currentUser = useAuthStore.getState().user;

      if (!currentUser || currentUser.id !== currentUserId) {
        return;
      }

      const followingIds = (currentUser.followingIds ?? []).filter(
        (id) => id !== targetId,
      );

      if (!remove) {
        followingIds.unshift(targetId);
      }

      const updatedUser = {
        ...currentUser,
        followingIds,
        followingCount: followingIds.length,
      };

      useAuthStore.setState({
        user: updatedUser,
      });

      queryClient.setQueryData<UserData>(["currentUser"], (previous) => ({
        ...(previous?.id === currentUser.id ? previous : currentUser),
        followingIds,
        followingCount: followingIds.length,
      }));

      const followingKey = [
        "users",
        "connections",
        currentUser.id,
        "following",
      ];

      const followersKey = ["users", "connections", targetId, "followers"];

      if (remove) {
        queryClient.setQueriesData<UserConnectionsPage>(
          { queryKey: followingKey },
          (previous) => removeConnection(previous, targetId),
        );

        queryClient.setQueriesData<UserConnectionsPage>(
          { queryKey: followersKey },
          (previous) => removeConnection(previous, currentUser.id),
        );
      }

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: followingKey,
        }),

        queryClient.invalidateQueries({
          queryKey: followersKey,
        }),

        queryClient.invalidateQueries({
          queryKey: ["users", "profile", targetId],
        }),
      ]);

      toast.success(
        remove ? "User unfollowed successfully" : "User followed successfully",
      );
    },

    onError: (error) => {
      toast.error(normalizeApiError(error).message);
    },
  });

  function toggleFollow() {
    if (
      !currentUserId ||
      !targetId ||
      currentUserId === targetId ||
      activeMutations > 0 ||
      mutation.isPending
    ) {
      return;
    }

    mutation.mutate(isFollowing);
  }

  return {
    isFollowing,
    toggleFollow,
    isPending: mutation.isPending || activeMutations > 0,
  };
}
