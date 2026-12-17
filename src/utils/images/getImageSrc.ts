import { CLOUDINARY_CLOUD_NAME } from "./cloudinaryLoader";

type ImageFields = {
  src: string | null;
  publicId: string | null;
};

export type ImageSource =
  | { kind: "cloudinary"; publicId: string }
  | { kind: "original"; url: string }
  | { kind: "placeholder" };

let missingCloudNameWarned = false;

export function getImageSrc({ src, publicId }: ImageFields): ImageSource {
  if (publicId && CLOUDINARY_CLOUD_NAME) {
    return { kind: "cloudinary", publicId };
  }

  if (
    publicId &&
    process.env.NODE_ENV !== "production" &&
    !missingCloudNameWarned
  ) {
    missingCloudNameWarned = true;
    console.warn(
      "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is not set: images are shown without Cloudinary transformations.",
    );
  }

  if (src) {
    return { kind: "original", url: src };
  }

  return { kind: "placeholder" };
}
