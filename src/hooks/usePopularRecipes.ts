import { useQuery } from "@tanstack/react-query";

import { getPopularRecipes } from "@/services/recipeService";

const limit = 4;

export function usePopularRecipes() {
  return useQuery({
    queryKey: ["recipes", "popular", limit],
    queryFn: ({ signal }) => getPopularRecipes(limit, signal),
  });
}
