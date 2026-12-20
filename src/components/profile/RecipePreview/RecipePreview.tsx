"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import ContentImage from "@/components/common/ContentImage";
import { IconButton } from "@/components/buttons/IconButton";

import type { UserRecipePreview } from "@/types/recipe";

import css from "./RecipePreview.module.css";

type RecipePreviewProps = {
  recipe: UserRecipePreview;
  canEdit?: boolean;
  onRemove?: () => void;
  isRemoving?: boolean;
};

export default function RecipePreview({
  recipe,
  canEdit = false,
  onRemove,
  isRemoving = false,
}: RecipePreviewProps) {
  const router = useRouter();

  const { id, title, description, thumb, thumbPublicId } = recipe;

  const [failedPhoto, setFailedPhoto] = useState<string>();

  const photoKey = JSON.stringify([thumb, thumbPublicId]);
  const showPlaceholder = failedPhoto === photoKey;

  return (
    <article className={css.card}>
      <div
        className={css.photo}
        onErrorCapture={() => setFailedPhoto(photoKey)}
      >
        <ContentImage
          src={showPlaceholder ? null : thumb}
          publicId={showPlaceholder ? null : thumbPublicId}
          placeholder="recipe"
          alt={title}
          sizes="(min-width: 768px) 100px, 75px"
          fill
        />
      </div>

      <div className={css.info}>
        <h3 className={css.title}>{title}</h3>

        <p className={css.description}>{description}</p>
      </div>

      <div className={css.actions}>
        <IconButton
          icon="icon-arrow-up-right-18"
          aria-label={`View ${title}`}
          width="var(--action-size)"
          height="var(--action-size)"
          iconWidth="var(--icon-size)"
          iconHeight="var(--icon-size)"
          onClick={() => router.push(`/recipe/${id}`)}
        />

        {canEdit && (
          <IconButton
            icon="icon-edit-18"
            aria-label={`Edit ${title}`}
            width="var(--action-size)"
            height="var(--action-size)"
            iconWidth="var(--icon-size)"
            iconHeight="var(--icon-size)"
            disabled={isRemoving}
            onClick={() => router.push(`/recipe/${id}/edit`)}
          />
        )}

        {onRemove && (
          <IconButton
            icon="icon-trash-18"
            aria-label={`Remove ${title}`}
            width="var(--action-size)"
            height="var(--action-size)"
            iconWidth="var(--icon-size)"
            iconHeight="var(--icon-size)"
            disabled={isRemoving}
            onClick={onRemove}
          />
        )}
      </div>
    </article>
  );
}
