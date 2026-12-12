"use client";

import { useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        // Data is treated as fresh for 1 minute: no refetch on remount in that time.
        staleTime: 60 * 1000,
        // Unused data is removed from the cache after 5 minutes.
        gcTime: 5 * 60 * 1000,
        // Don't refetch every time the user switches browser tabs.
        refetchOnWindowFocus: false,
        // One retry for network hiccups; not for 4xx errors (they won't fix themselves).
        retry: (failureCount, error) => {
          const status = (error as { response?: { status?: number } }).response
            ?.status;
          if (status && status >= 400 && status < 500) return false;
          return failureCount < 1;
        },
      },
      mutations: {
        // Never repeat a POST/PATCH/DELETE automatically.
        retry: false,
      },
    },
  });

export default function QueryProvider({ children }: { children: ReactNode }) {
  // useState makes sure each browser tab gets one client that survives re-renders,
  // and that different users never share a cache on the server.
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {process.env.NODE_ENV === "development" && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}