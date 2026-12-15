"use client";

import Image from "next/image";

import { cloudinaryLoader } from "@/utils/images/cloudinaryLoader";

import css from "./CloudinaryImage.module.css";

export type ImageDimensions =
  { fill: true } | { fill?: false; width: number; height: number };

type CloudinaryImageProps = {
  publicId: string;
  alt: string;
  sizes: string;
  preload?: boolean;
} & ImageDimensions;

export default function CloudinaryImage(props: CloudinaryImageProps) {
  const { publicId, alt, sizes, preload = false } = props;
  const dimensions = props.fill
    ? { fill: true as const }
    : { width: props.width, height: props.height };

  return (
    <Image
      src={publicId}
      loader={cloudinaryLoader}
      alt={alt}
      sizes={sizes}
      preload={preload}
      className={css.image}
      {...dimensions}
    />
  );
}
