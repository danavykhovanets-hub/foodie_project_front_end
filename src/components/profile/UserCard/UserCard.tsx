"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/buttons/Button";
import { IconButton } from "@/components/buttons/IconButton";
import ContentImage from "@/components/common/ContentImage/ContentImage";

import { useAuthStore } from "@/store/authStore";
import { useModalStore } from "@/store/modalStore";
import { useFollowUser } from "@/hooks/useFollowUser";

import type { UserConnection, UserConnectionTab } from "@/types/user";

import css from "./UserCard.module.css";

type UserCardProps = {
  user: UserConnection;
  profileId: string;
  tab: UserConnectionTab;
};

const DEFAULT_AVATAR =
  "/assets/placeholders/avatar/placeholder-avatar-tab-desk@2x.webp";

export default function UserCard({ user, profileId, tab }: UserCardProps) {
  const router = useRouter();

  const currentUserId = useAuthStore((state) => state.user?.id);

  const [failedAvatar, setFailedAvatar] = useState<string | null>(null);

  const isMyCard = user.id === currentUserId;

  const isOwnFollowerCard =
    isMyCard && tab === "followers" && profileId !== currentUserId;

  const targetId = isOwnFollowerCard ? profileId : user.id;

  const { isFollowing, toggleFollow, isPending } = useFollowUser(targetId);

  const openModal = useModalStore((state) => state.openModal);

  const handleFollowClick =
    tab === "following" && isFollowing
      ? () =>
          openModal({
            type: "unfollowUser",
            payload: { userId: targetId, name: user.name },
          })
      : toggleFollow;

  const canFollow =
    Boolean(currentUserId) && (!isMyCard || (isOwnFollowerCard && isFollowing));

  const avatar = user.avatar?.trim();

  const avatarSrc = avatar && avatar !== failedAvatar ? avatar : DEFAULT_AVATAR;

  return (
    <article className={css.card}>
      <div className={css.identity}>
        <div className={css.avatar}>
          <Image
            src={avatarSrc}
            alt={`${user.name}'s avatar`}
            fill
            sizes="(min-width: 768px) 85px, 60px"
            unoptimized
            onError={() => setFailedAvatar(avatarSrc)}
          />
        </div>

        <div className={css.info}>
          <div className={css.text}>
            <h3 className={css.name}>{user.name}</h3>

            <p className={css.recipesCount}>Own recipes: {user.recipesCount}</p>
          </div>

          {canFollow && (
            <Button
              grayBordered
              className={css.followButton}
              disabled={isPending}
              isLoading={isPending}
              onClick={handleFollowClick}
            >
              {isFollowing ? "Unfollow" : "Follow"}
            </Button>
          )}
        </div>
      </div>

      <ul className={css.recipes}>
        {user.recentRecipes.slice(0, 4).map((recipe) => (
          <li key={recipe.id} className={css.recipe}>
            <Link
              href={`/recipe/${recipe.id}`}
              aria-label={recipe.title}
              className={css.recipeLink}
            >
              <ContentImage
                src={recipe.thumb}
                publicId={recipe.thumbPublicId}
                alt={recipe.title}
                placeholder="recipe"
                sizes="100px"
                fill
              />
            </Link>
          </li>
        ))}
      </ul>

      <IconButton
        icon="icon-arrow-up-right-18"
        aria-label={`View ${user.name}'s profile`}
        width="var(--action-size)"
        height="var(--action-size)"
        iconWidth="var(--icon-size)"
        iconHeight="var(--icon-size)"
        padding={0}
        onClick={() => router.push(`/user/${user.id}`)}
      />
    </article>
  );
}
