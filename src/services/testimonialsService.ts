import { queryOptions } from "@tanstack/react-query";

import { apiClient } from "@/lib/api/client";

import type { Testimonial } from "@/types/testimonial";

export const getTestimonials = async (
  signal?: AbortSignal,
): Promise<Testimonial[]> => {
  const { data } = await apiClient.get<Testimonial[]>("/testimonials", {
    signal,
  });

  return data;
};

export const testimonialsQueryOptions = queryOptions({
  queryKey: ["testimonials"],
  queryFn: ({ signal }) => getTestimonials(signal),
  staleTime: 10 * 60 * 1000,
});
