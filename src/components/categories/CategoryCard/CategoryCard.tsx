import Link from "next/link";

import RecipeImage from "@/components/common/RecipeImage";
import { IMAGE_SIZES } from "@/utils/images/imageSizes";

import type { Category } from "@/types/recipe";

import css from "./CategoryCard.module.css";

type CategoryCardProps = {
  category: Category;
};

export default function CategoryCard({ category }: CategoryCardProps) {
  const { id, name, image, imagePublicId } = category;

  return (
    <Link href={`/category/${id}`} className={css.card}>
      <RecipeImage
        thumb={image ?? null}
        thumbPublicId={imagePublicId ?? null}
        alt=""
        fill
        sizes={IMAGE_SIZES.categoryCard}
        placeholder="category"
      />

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
