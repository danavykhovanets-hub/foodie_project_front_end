import type { UserData } from "./user";

export interface RecipePreview {
  id: string;
  title: string;
  description: string | null;
  thumb: string | null;
  thumbPublicId: string | null;
  owner: Pick<UserData, "id" | "name" | "avatar">;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image?: string | null;
  imagePublicId?: string | null;
}

export interface RecipeIngredient {
  id: string;
  name: string;
  img: string | null;
  measure: string | null;
}

export interface RecipeDetails {
  id: string;
  title: string;
  description: string | null;
  instructions: string;
  thumb: string | null;
  thumbPublicId: string | null;
  time: number | null;
  category: { id: string; name: string };
  area: { id: string; name: string } | null;
  owner: Pick<UserData, "id" | "name" | "avatar">;
  ingredients: RecipeIngredient[];
}
