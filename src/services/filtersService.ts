import { queryOptions } from "@tanstack/react-query";

import { apiClient } from "@/lib/api/client";

import type { Category } from "@/types/recipe";

export const getCategories = async (): Promise<Category[]> => {
  const { data } = await apiClient.get<Category[]>("/categories");

  return data;
};

export const categoriesQueryOptions = queryOptions({
  queryKey: ["categories"],
  queryFn: getCategories,
  staleTime: Infinity,
  gcTime: Infinity,
});
