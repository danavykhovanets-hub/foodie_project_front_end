"use client";

import Image from "next/image";
import { useState } from "react";

import css from "./IngredientCard.module.css";

export interface IngredientCardProps {
  name: string;
  quantity: string | null;
  image?: string | null;
  onRemove?: () => void;
}

export function IngredientCard({
  name,
  quantity,
  image,
  onRemove,
}: IngredientCardProps) {
  const [failedImage, setFailedImage] = useState<string | null>(null);

  const hasImage = Boolean(image && image !== failedImage);

  return (
    <div className={css.card}>
      {hasImage && image && (
        <div className={css.imageWrapper}>
          <div className={css.imageContent}>
            <Image
              src={image}
              alt={name}
              fill
              sizes="(max-width: 767px) 55px, 60px"
              className={css.image}
              onError={() => setFailedImage(image)}
            />
          </div>
        </div>
      )}

      <div className={css.text}>
        <p className={css.name}>{name}</p>

        {quantity && <p className={css.quantity}>{quantity}</p>}
      </div>

      {onRemove && (
        <button
          type="button"
          className={css.removeButton}
          aria-label={`Remove ${name}`}
          onClick={onRemove}
        >
          <svg className={css.removeIcon} aria-hidden="true">
            <use href="/assets/sprite.svg#icon-close" />
          </svg>
        </button>
      )}
    </div>
  );
}
