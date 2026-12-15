"use client";

import Image from "next/image";

import { cloudinaryLoader } from "@/utils/images/cloudinaryLoader";
import { getRecipeImageSrc } from "@/utils/images/getRecipeImageSrc";

import css from "./RecipeImage.module.css";

type RecipeImageProps = {
  thumb: string | null;
  thumbPublicId: string | null;
  alt: string;
  sizes: string;
  preload?: boolean;
} & ({ fill: true } | { fill?: false; width: number; height: number });

const PLACEHOLDER_DIR = "/assets/placeholders/recipe/placeholder-recipe";

const placeholderSrcSet = (size: "mob" | "tab" | "desk", ext: "webp" | "jpg") =>
  `${PLACEHOLDER_DIR}-${size}.${ext} 1x, ${PLACEHOLDER_DIR}-${size}@2x.${ext} 2x`;

export default function RecipeImage(props: RecipeImageProps) {
  const { thumb, thumbPublicId, alt, sizes, preload = false } = props;
  const src = getRecipeImageSrc({ thumb, thumbPublicId });
  const dimensions = props.fill
    ? { fill: true as const }
    : { width: props.width, height: props.height };

  if (src.kind === "cloudinary") {
    return (
      <Image
        src={src.publicId}
        loader={cloudinaryLoader}
        alt={alt}
        sizes={sizes}
        preload={preload}
        className={css.image}
        {...dimensions}
      />
    );
  }

  if (src.kind === "original") {
    return (
      <Image
        src={src.url}
        alt={alt}
        sizes={sizes}
        preload={preload}
        unoptimized
        className={css.image}
        {...dimensions}
      />
    );
  }

  // Ready-made @2x / webp assets per breakpoint: served as is, bypassing
  // the Next optimizer (Vercel transformation quota).
  return (
    <picture>
      <source
        media="(min-width: 1440px)"
        type="image/webp"
        srcSet={placeholderSrcSet("desk", "webp")}
      />
      <source
        media="(min-width: 1440px)"
        srcSet={placeholderSrcSet("desk", "jpg")}
      />
      <source
        media="(min-width: 768px)"
        type="image/webp"
        srcSet={placeholderSrcSet("tab", "webp")}
      />
      <source
        media="(min-width: 768px)"
        srcSet={placeholderSrcSet("tab", "jpg")}
      />
      <source type="image/webp" srcSet={placeholderSrcSet("mob", "webp")} />
      <img
        src={`${PLACEHOLDER_DIR}-mob.jpg`}
        srcSet={placeholderSrcSet("mob", "jpg")}
        alt={alt}
        width={props.fill ? undefined : props.width}
        height={props.fill ? undefined : props.height}
        loading={preload ? "eager" : "lazy"}
        fetchPriority={preload ? "high" : undefined}
        decoding="async"
        className={props.fill ? `${css.image} ${css.fill}` : css.image}
      />
    </picture>
  );
}
