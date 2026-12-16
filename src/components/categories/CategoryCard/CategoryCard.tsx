import Image from "next/image";
import Link from "next/link";

import CloudinaryImage from "@/components/common/CloudinaryImage";
import { getRecipeImageSrc } from "@/utils/images/getRecipeImageSrc";
import { IMAGE_SIZES } from "@/utils/images/imageSizes";

import type { Category } from "@/types/recipe";

import css from "./CategoryCard.module.css";

type CategoryCardProps = {
  category: Category;
};

export default function CategoryCard({ category }: CategoryCardProps) {
  const { id, name, image, imagePublicId } = category;
  const src = getRecipeImageSrc({
    thumb: image ?? null,
    thumbPublicId: imagePublicId ?? null,
  });

  return (
    <Link href={`/category/${id}`} className={css.card}>
      {src.kind === "cloudinary" && (
        <CloudinaryImage
          publicId={src.publicId}
          alt=""
          fill
          sizes={IMAGE_SIZES.categoryCard}
        />
      )}
      {src.kind === "original" && (
        <Image
          src={src.url}
          alt=""
          fill
          sizes={IMAGE_SIZES.categoryCard}
          unoptimized
          className={css.image}
        />
      )}

      <span className={css.controls}>
        <span className={css.chip}>{name}</span>
        <span className={css.arrow} aria-hidden="true">
          <svg className={css.icon}>
            <use href="/assets/sprite.svg#icon-arrow-up-right-18" />
          </svg>
        </span>
      </span>
    </Link>
  );
}
