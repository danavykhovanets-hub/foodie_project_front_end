import type { UserData } from "./user";

export interface RecipePreview {
  id: string;
  title: string;
  description: string | null;
  thumb: string | null;
  thumbPublicId: string | null;
  owner: Pick<UserData, "id" | "name" | "avatar">;
}
