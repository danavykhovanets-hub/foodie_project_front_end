"use client";

import { useEffect, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { setupInterceptors } from "@/lib/api/interceptors";
import { resetUserSession } from "@/services/authService";

interface ApiProviderProps {
  children: ReactNode;
}

export default function ApiProvider({ children }: ApiProviderProps) {
  const queryClient = useQueryClient();

  useEffect(() => {
    setupInterceptors(() => resetUserSession(queryClient));
  }, [queryClient]);

  return children;
}
