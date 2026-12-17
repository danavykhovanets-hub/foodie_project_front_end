import { queryOptions } from "@tanstack/react-query";

import { apiClient, normalizeApiError } from "@/lib/api";

export interface Area {
  id: string;
  name: string;
}

export const getAreas = async (): Promise<Area[]> => {
  try {
    const { data } = await apiClient.get<Area[]>("/areas");

    return data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const areasQueryOptions = queryOptions({
  queryKey: ["areas"],
  queryFn: getAreas,
  staleTime: Infinity,
  gcTime: Infinity,
});
