import Link, { useLinkStatus } from "next/link";

import ContentImage from "@/components/common/ContentImage";
import { Loader } from "@/components/layout/Loader";
import { IMAGE_SIZES } from "@/utils/images/imageSizes";

import type { Category } from "@/types/recipe";

import css from "./CategoryCard.module.css";

type CategoryCardProps = {
  category: Category;
};

function CategoryLinkContent({ category }: CategoryCardProps) {
  const { pending } = useLinkStatus();
  const { name, image, imagePublicId } = category;

  return (
    <>
      {pending && (
        <Loader position="fixed" label={`Loading ${name} category`} />
      )}
      <ContentImage
        src={image ?? null}
        publicId={imagePublicId ?? null}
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
    </>
  );
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={`/category/${category.id}#recipes`} className={css.card}>
      <CategoryLinkContent category={category} />
    </Link>
  );
}
