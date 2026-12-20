"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import ContentImage from "@/components/common/ContentImage";
import { IMAGE_SIZES } from "@/utils/images/imageSizes";
import { IconButton } from "@/components/buttons/IconButton";
import { useRecipeFavorite } from "@/hooks/useRecipeFavorite";
import { useAuthStore, useModalStore } from "@/store";
import type { RecipePreview } from "@/types/recipe";
import css from "./RecipeCard.module.css";

export default function RecipeCard({ recipe }: { recipe: RecipePreview }) {
  const { id, title, description, owner, thumb, thumbPublicId } = recipe;
  const [failedPhoto, setFailedPhoto] = useState<string>();
  const [failedAvatar, setFailedAvatar] = useState<string | null>(null);
  const photoKey = JSON.stringify([thumb, thumbPublicId]);
  const showPlaceholder = failedPhoto === photoKey;
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAuthLoading = useAuthStore((state) => state.isLoading);
  const openModal = useModalStore((state) => state.openModal);
  const {
    isFavorite,
    toggleFavorite,
    isAuthLoading: isFavoriteLoading,
    isPending,
  } = useRecipeFavorite(id);

  const author = (
    <>
      <Image
        className={css.avatar}
        onError={() => setFailedAvatar(owner.avatar)}
        src={
          owner.avatar && owner.avatar !== failedAvatar
            ? owner.avatar
            : "/assets/placeholders/avatar/placeholder-avatar-tab-desk.webp"
        }
        alt=""
        width={40}
        height={40}
        unoptimized
      />
      <span>{owner.name}</span>
    </>
  );

  return (
    <article className={css.card}>
      <Link href={`/recipe/${id}`} className={css.link}>
        <span
          className={css.photo}
          onErrorCapture={() => setFailedPhoto(photoKey)}
        >
          <ContentImage
            src={showPlaceholder ? null : thumb}
            publicId={showPlaceholder ? null : thumbPublicId}
            placeholder="recipe"
            alt=""
            sizes={IMAGE_SIZES.recipeCard}
            fill
          />
        </span>
        <h3 className={css.title}>{title}</h3>
        <p className={css.description}>{description}</p>
        <span className={css.arrow} aria-hidden="true">
          <svg>
            <use href="/assets/sprite.svg#icon-arrow-up-right-18" />
          </svg>
        </span>
      </Link>
      <div className={css.row}>
        {isAuthLoading ? (
          <span className={css.author}>{author}</span>
        ) : isAuthenticated ? (
          <Link href={`/user/${owner.id}`} className={css.author}>
            {author}
          </Link>
        ) : (
          <button
            type="button"
            className={css.author}
            onClick={() => openModal("signIn")}
          >
            {author}
          </button>
        )}
        <IconButton
          icon="icon-heart-18"
          variant={isFavorite ? "secondary" : "primary"}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${title} from favorites`
              : `Add ${title} to favorites`
          }
          disabled={isAuthLoading || isFavoriteLoading || isPending}
          isLoading={isPending}
          onClick={toggleFavorite}
          width="var(--action-size)"
          height="var(--action-size)"
          iconWidth="var(--icon-size)"
          iconHeight="var(--icon-size)"
        />
      </div>
    </article>
  );
}
