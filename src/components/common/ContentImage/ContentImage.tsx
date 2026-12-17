import Image from "next/image";

import CloudinaryImage, {
  type ImageDimensions,
} from "@/components/common/CloudinaryImage";
import { getImageSrc } from "@/utils/images/getImageSrc";

import css from "./ContentImage.module.css";

type ContentImageProps = {
  src: string | null;
  publicId: string | null;
  alt: string;
  sizes: string;
  preload?: boolean;
  placeholder: Placeholder;
} & ImageDimensions;

type Placeholder = "recipe" | "category";

const placeholderPath = (placeholder: Placeholder) =>
  `/assets/placeholders/${placeholder}/placeholder-${placeholder}`;

const placeholderSrcSet = (
  dir: string,
  size: "mob" | "tab" | "desk",
  ext: "webp" | "jpg",
) => `${dir}-${size}.${ext} 1x, ${dir}-${size}@2x.${ext} 2x`;

export default function ContentImage(props: ContentImageProps) {
  const { src, publicId, alt, sizes, preload = false, placeholder } = props;
  const source = getImageSrc({ src, publicId });
  const dimensions = props.fill
    ? { fill: true as const }
    : { width: props.width, height: props.height };

  if (source.kind === "cloudinary") {
    return (
      <CloudinaryImage
        publicId={source.publicId}
        alt={alt}
        sizes={sizes}
        preload={preload}
        {...dimensions}
      />
    );
  }

  if (source.kind === "original") {
    return (
      <Image
        src={source.url}
        alt={alt}
        sizes={sizes}
        preload={preload}
        unoptimized
        className={css.image}
        {...dimensions}
      />
    );
  }

  const dir = placeholderPath(placeholder);

  // Ready-made @2x / webp assets per breakpoint: served as is, bypassing
  // the Next optimizer (Vercel transformation quota).
  return (
    <picture>
      <source
        media="(min-width: 1440px)"
        type="image/webp"
        srcSet={placeholderSrcSet(dir, "desk", "webp")}
      />
      <source
        media="(min-width: 1440px)"
        srcSet={placeholderSrcSet(dir, "desk", "jpg")}
      />
      <source
        media="(min-width: 768px)"
        type="image/webp"
        srcSet={placeholderSrcSet(dir, "tab", "webp")}
      />
      <source
        media="(min-width: 768px)"
        srcSet={placeholderSrcSet(dir, "tab", "jpg")}
      />
      <source
        type="image/webp"
        srcSet={placeholderSrcSet(dir, "mob", "webp")}
      />
      <img
        src={`${dir}-mob.jpg`}
        srcSet={placeholderSrcSet(dir, "mob", "jpg")}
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
