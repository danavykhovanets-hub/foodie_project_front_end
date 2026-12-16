import { CLOUDINARY_CLOUD_NAME } from "./cloudinaryLoader";

type RecipeImageFields = {
  thumb: string | null;
  thumbPublicId: string | null;
};

export type RecipeImageSrc =
  | { kind: "cloudinary"; publicId: string }
  | { kind: "original"; url: string }
  | { kind: "placeholder" };

let missingCloudNameWarned = false;

export function getRecipeImageSrc({
  thumb,
  thumbPublicId,
}: RecipeImageFields): RecipeImageSrc {
  if (thumbPublicId && CLOUDINARY_CLOUD_NAME) {
    return { kind: "cloudinary", publicId: thumbPublicId };
  }

  if (
    thumbPublicId &&
    process.env.NODE_ENV !== "production" &&
    !missingCloudNameWarned
  ) {
    missingCloudNameWarned = true;
    console.warn(
      "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is not set: recipe photos are shown without Cloudinary transformations.",
    );
  }

  if (thumb) {
    return { kind: "original", url: thumb };
  }

  return { kind: "placeholder" };
}
