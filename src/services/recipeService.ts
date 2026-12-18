import { apiClient, normalizeApiError } from "@/lib/api";
import type { RecipePreview } from "@/types/recipe";

export async function getPopularRecipes(limit: number, signal?: AbortSignal) {
  const { data } = await apiClient.get<{ data: RecipePreview[] }>(
    "/recipes/popular",
    { params: { limit }, signal },
  );

  return data.data;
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
  await apiClient.delete(`/recipes/${recipeId}/favorite`);
}
export async function createRecipe(formData: FormData) {
  const { data } = await apiClient.post<{ id: string }>("/recipes", formData);

  return data;
}
