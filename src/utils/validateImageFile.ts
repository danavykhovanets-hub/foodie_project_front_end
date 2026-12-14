import { ERROR_MESSAGES } from "@/constants/errorMessages";

// Same rules as the backend upload middleware (src/middleware/upload.ts).
export const ALLOWED_IMAGE_TYPES: readonly string[] = [
  "image/jpeg",
  "image/png",
  "image/webp",
];
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return ERROR_MESSAGES.IMAGE_INVALID_TYPE;
  }

  if (file.size > MAX_IMAGE_SIZE) {
    return ERROR_MESSAGES.IMAGE_TOO_LARGE;
  }

  return null;
}
