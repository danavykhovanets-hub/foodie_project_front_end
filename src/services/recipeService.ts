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

// Popular recipe previews omit favorite status. Collect only IDs for the cards.
export async function getFavoriteIds(signal: AbortSignal) {
  const ids: string[] = [];
  let page = 1;
  while (true) {
    const { data } = await apiClient.get<{
      data: Pick<RecipePreview, "id">[];
      pagination: { totalPages: number };
    }>("/recipes/favorites", { params: { page, limit: 12 }, signal });

    ids.push(...data.data.map((recipe) => recipe.id));
    if (page >= data.pagination.totalPages || !data.data.length) return ids;
    page++;
  }
}
