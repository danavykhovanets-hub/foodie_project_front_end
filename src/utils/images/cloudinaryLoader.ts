import type { ImageLoader } from "next/image";

export const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "";

// src is a Cloudinary public_id (with folder), e.g. "foodies/recipes/<id>".
// Callers must check CLOUDINARY_CLOUD_NAME first and fall back to the full URL
// (see getRecipeImageSrc): without it the URL would be broken.
export const cloudinaryLoader: ImageLoader = ({ src, width }) => {
  if (!CLOUDINARY_CLOUD_NAME) {
    throw new Error(
      "cloudinaryLoader: NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is not set.",
    );
  }

  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/c_limit,w_${width},f_auto,q_auto/${src}`;
};
