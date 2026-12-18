"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import Image from "next/image";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { useProfile } from "@/hooks/useProfile";
import { useModalStore } from "@/store/modalStore";
import { useAuthStore } from "@/store/authStore";
import { updateAvatar, followUser, unfollowUser } from "@/services/userService";
import { normalizeApiError } from "@/lib/api";

import {
  ALLOWED_IMAGE_TYPES,
  validateImageFile,
} from "@/utils/validateImageFile";

import { Button } from "@/components/buttons/Button";
import { IconButton } from "@/components/buttons/IconButton";
import ErrorState from "@/components/common/ErrorState/ErrorState";
import { Loader } from "@/components/layout/Loader";

import type { UserData } from "@/types/user";

import css from "./UserInfo.module.css";

type UserInfoProps = {
  profileId: string;
};

const DEFAULT_AVATAR =
  "/assets/placeholders/avatar/placeholder-avatar-tab-desk@2x.webp";

export default function UserInfo({ profileId }: UserInfoProps) {
  const {
    data: user,
    isOwnProfile,
    isPending,
    isFetching,
    error,
    refetch,
  } = useProfile(profileId);

  useEffect(() => {
      if (error) {
      toast.error(normalizeApiError(error).message, {
          id: "profile-load",
      });
      }
  }, [error]);

  const openModal = useModalStore((state) => state.openModal);

  const currentUserId = useAuthStore((state) => state.user?.id);

  const isFollowing = useAuthStore(
    (state) => state.user?.followingIds?.includes(profileId) ?? false,
  );

  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [failedAvatar, setFailedAvatar] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const avatarMutation = useMutation({
    networkMode: "always",
    mutationFn: updateAvatar,

    onSuccess: ({ avatar }) => {
      const currentUser = useAuthStore.getState().user;

      if (!currentUser || currentUser.id !== profileId) return;

      useAuthStore.setState({
        user: { ...currentUser, avatar },
      });

      queryClient.setQueryData<UserData>(["currentUser"], (previousUser) =>
        previousUser ? { ...previousUser, avatar } : { ...currentUser, avatar },
      );

      setFailedAvatar(null);

      toast.success("Avatar updated successfully");
    },

    onError: (error) => {
      toast.error(normalizeApiError(error).message);
    },

    onSettled: () => {
      setPreview(null);
    },
  });

  const followMutation = useMutation({
    networkMode: "always",

    mutationFn: async (remove: boolean) => {
      if (remove) {
        await unfollowUser(profileId);
      } else {
        await followUser(profileId);
      }
    },

    onSuccess: async (_, remove) => {
      const currentUser = useAuthStore.getState().user;

      if (!currentUser || currentUser.id !== currentUserId) return;

      const followingIds = (currentUser.followingIds ?? []).filter(
        (id) => id !== profileId,
      );

      if (!remove) {
        followingIds.unshift(profileId);
      }

      const updatedUser = {
        ...currentUser,
        followingIds,
        followingCount: followingIds.length,
      };

      useAuthStore.setState({ user: updatedUser });

      queryClient.setQueryData(["currentUser"], updatedUser);

      await queryClient.invalidateQueries({
        queryKey: ["users", "profile", profileId],
      });

      toast.success(
        remove ? "User unfollowed successfully" : "User followed successfully",
      );
    },

    onError: (error) => {
      toast.error(normalizeApiError(error).message);
    },
  });

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file || !isOwnProfile || avatarMutation.isPending) return;

    const validationError = validateImageFile(file);

    if (validationError) {
      toast.error(validationError);
      return;
    }

    setPreview(URL.createObjectURL(file));

    avatarMutation.mutate(file);
  }

  if (isPending) {
    return <Loader position="section" label="Loading profile" />;
  }

  if (!user) {
    return (
      <ErrorState
        message="Failed to load profile"
        onRetry={() => refetch()}
        isRetrying={isFetching}
      />
    );
  }

  const avatar = user.avatar?.trim();

  const avatarSrc =
    preview || (avatar && avatar !== failedAvatar ? avatar : DEFAULT_AVATAR);

  return (
    <div className={css.userInfo}>
      <div className={css.card}>
        <div className={css.avatar}>
          <Image
            src={avatarSrc}
            alt={`${user.name}'s avatar`}
            fill
            sizes="(min-width: 768px) 120px, 80px"
            unoptimized
            onError={() => setFailedAvatar(avatarSrc)}
          />

          {isOwnProfile && (
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept={ALLOWED_IMAGE_TYPES.join(",")}
                onChange={handleAvatarChange}
                disabled={avatarMutation.isPending}
                hidden
              />

              <IconButton
                icon="icon-plus-20"
                variant="secondary"
                aria-label="Upload avatar"
                className={css.uploadButton}
                width="var(--avatar-button-size)"
                height="var(--avatar-button-size)"
                iconWidth="var(--avatar-icon-size)"
                iconHeight="var(--avatar-icon-size)"
                padding={0}
                disabled={avatarMutation.isPending}
                isLoading={avatarMutation.isPending}
                onClick={() => fileInputRef.current?.click()}
              />
            </>
          )}
        </div>

        <h2 className={css.name}>{user.name}</h2>

        <ul className={css.stats}>
          <li className={css.stat}>
            <span className={css.label}>Email:</span>
            <span className={css.value}>{user.email}</span>
          </li>

          <li className={css.stat}>
            <span className={css.label}>Added recipes:</span>
            <span className={css.value}>{user.recipesCount}</span>
          </li>

          {isOwnProfile && "favoritesCount" in user && (
            <li className={css.stat}>
              <span className={css.label}>Favorites:</span>
              <span className={css.value}>{user.favoritesCount}</span>
            </li>
          )}

          <li className={css.stat}>
            <span className={css.label}>Followers:</span>
            <span className={css.value}>{user.followersCount}</span>
          </li>

          {isOwnProfile && "followingCount" in user && (
            <li className={css.stat}>
              <span className={css.label}>Following:</span>
              <span className={css.value}>{user.followingCount}</span>
            </li>
          )}
        </ul>
      </div>

      {isOwnProfile ? (
        <Button
          fullWidth
          className={css.actionButton}
          onClick={() => openModal("logOut")}
        >
          Log Out
        </Button>
      ) : (
        <Button
          fullWidth
          className={css.actionButton}
          disabled={followMutation.isPending}
          isLoading={followMutation.isPending}
          onClick={() => followMutation.mutate(isFollowing)}
        >
          {followMutation.isPending
            ? isFollowing
              ? "Unfollowing..."
              : "Following..."
            : isFollowing
              ? "Unfollow"
              : "Follow"}
        </Button>
      )}
    </div>
  );
}
