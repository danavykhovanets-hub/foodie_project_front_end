import { queryOptions } from "@tanstack/react-query";

import { apiClient } from "@/lib/api";

export interface Area {
  id: string;
  name: string;
}

export const getAreas = async (): Promise<Area[]> => {
  const { data } = await apiClient.get<Area[]>("/areas");

  return data;
};

export const areasQueryOptions = queryOptions({
  queryKey: ["areas"],
  queryFn: getAreas,
  staleTime: Infinity,
  gcTime: Infinity,
});
