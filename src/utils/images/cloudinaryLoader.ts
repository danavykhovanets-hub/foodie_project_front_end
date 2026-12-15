import type { ImageLoader } from "next/image";

export const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "";

// src is a Cloudinary public_id (with folder), e.g. "foodies/recipes/<id>".
export const cloudinaryLoader: ImageLoader = ({ src, width }) =>
  `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/c_limit,w_${width},f_auto,q_auto/${src}`;
