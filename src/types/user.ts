import type { UserRecipePreview, RecipesPage } from "./recipe";

export interface UserData {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  recipesCount: number;
  favoritesCount: number;
  favoriteIds: string[];
  followersCount: number;
  followingCount: number;
  followingIds: string[];
}

export type UserDetails = Pick<
  UserData,
  "id" | "name" | "email" | "avatar" | "recipesCount" | "followersCount"
>;

export type UserConnectionTab = "followers" | "following";

export type UserConnection = Pick<
  UserData,
  "id" | "name" | "avatar" | "recipesCount"
> & {
  recentRecipes: Pick<
    UserRecipePreview,
    "id" | "title" | "thumb" | "thumbPublicId"
  >[];
};

export type UserConnectionsPage = {
  data: UserConnection[];
  pagination: RecipesPage["pagination"];
};
