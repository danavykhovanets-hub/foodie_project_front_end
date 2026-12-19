import type { UserData } from "./user";

export interface RecipePreview {
  id: string;
  title: string;
  description: string | null;
  thumb: string | null;
  thumbPublicId: string | null;
  owner: Pick<UserData, "id" | "name" | "avatar">;
}

export interface RecipesPage {
  data: RecipePreview[];
  pagination: {
    total: number;
    page: number;
    totalPages: number;
    perPage: number;
  };
}

export type UserRecipePreview = Omit<RecipePreview, "owner">;

export type UserRecipesPage = Omit<RecipesPage, "data"> & {
  data: UserRecipePreview[];
};

export interface RecipesQuery {
  categoryId?: string;
  areaId?: string;
  ingredientId?: string;
  ownerId?: string;
  page: number;
  limit: number;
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
