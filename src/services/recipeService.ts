import { queryOptions } from "@tanstack/react-query";

import { apiClient, normalizeApiError } from "@/lib/api";
import type {
  RecipeDetails,
  RecipePreview,
  RecipesPage,
  RecipesQuery,
  UserRecipesPage,
} from "@/types/recipe";

export async function getRecipeById(
  id: string,
  signal?: AbortSignal,
  timeout?: number,
) {
  const { data } = await apiClient.get<RecipeDetails>(`/recipes/${id}`, {
    signal,
    timeout,
  });

  return data;
}

export const recipeQueryOptions = (id: string, timeout?: number) =>
  queryOptions({
    queryKey: ["recipe", id],
    queryFn: ({ signal }) => getRecipeById(id, signal, timeout),
    staleTime: 60 * 1000,
  });

export async function getPopularRecipes(limit: number, signal?: AbortSignal) {
  const { data } = await apiClient.get<{ data: RecipePreview[] }>(
    "/recipes/popular",
    { params: { limit }, signal },
  );

  return data.data;
}

export async function getRecipes(query: RecipesQuery, signal?: AbortSignal) {
  const { data } = await apiClient.get<RecipesPage>("/recipes", {
    params: query,
    signal,
  });

  return data;
}

export async function addFavorite(recipeId: string) {
  try {
    await apiClient.post(`/recipes/${recipeId}/favorite`);
    return "added";
  } catch (error) {
    if (normalizeApiError(error).status === 409) return "already-saved";
    throw error;
  }
}

export async function removeFavorite(recipeId: string) {
  try {
    await apiClient.delete(`/recipes/${recipeId}/favorite`);
  } catch (error) {
    const { status, message } = normalizeApiError(error);
    if (status === 404 && message === "Recipe is not in favorites") return;
    throw error;
  }
}
export async function createRecipe(formData: FormData) {
  const { data } = await apiClient.post<{ id: string }>("/recipes", formData);

  return data;
}

export async function updateRecipe(id: string, formData: FormData) {
  const { data } = await apiClient.patch<RecipeDetails>(
    `/recipes/${id}`,
    formData,
  );

  return data;
}

export async function getMyRecipes(
  page: number,
  limit: number,
  signal?: AbortSignal,
) {
  const { data } = await apiClient.get<UserRecipesPage>("/recipes/my", {
    params: { page, limit },
    signal,
  });

  return data;
}

export async function getFavoriteRecipes(
  page: number,
  limit: number,
  signal?: AbortSignal,
) {
  const { data } = await apiClient.get<UserRecipesPage>("/recipes/favorites", {
    params: { page, limit },
    signal,
  });

  return data;
}

export async function deleteRecipe(recipeId: string) {
  await apiClient.delete(`/recipes/${recipeId}`);
}
