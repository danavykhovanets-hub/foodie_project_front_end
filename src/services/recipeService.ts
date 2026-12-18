import { apiClient, normalizeApiError } from "@/lib/api";
import type {
  RecipeDetails,
  RecipePreview,
  RecipesPage,
  RecipesQuery,
} from "@/types/recipe";

export async function getRecipeById(id: string, signal?: AbortSignal) {
  const { data } = await apiClient.get<RecipeDetails>(`/recipes/${id}`, {
    signal,
  });

  return data;
}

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
