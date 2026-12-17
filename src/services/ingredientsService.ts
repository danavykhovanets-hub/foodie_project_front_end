import { queryOptions } from "@tanstack/react-query";

import { apiClient, normalizeApiError } from "@/lib/api";

export interface Ingredient {
  id: string;
  name: string;
  description: string | null;
  img: string | null;
}

export const getIngredients = async (): Promise<Ingredient[]> => {
  try {
    const { data } = await apiClient.get<Ingredient[]>("/ingredients");

    return data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const ingredientsQueryOptions = queryOptions({
  queryKey: ["ingredients"],
  queryFn: getIngredients,
  staleTime: Infinity,
  gcTime: Infinity,
});
