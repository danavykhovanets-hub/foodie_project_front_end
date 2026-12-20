"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import axios from "axios";
import { useQueryClient } from "@tanstack/react-query";
import { usePathname } from "next/navigation";

import {
  refreshAccessToken,
  getCurrentUser,
  resetUserSession,
} from "@/services/authService";
import { useAuthStore } from "@/store/authStore";
import { Loader } from "@/components/layout/Loader";

interface AuthProviderProps {
  children: ReactNode;
}

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isSessionReady, setIsSessionReady] = useState(false);
  const queryClient = useQueryClient();
  const pathname = usePathname();

  const hasLoggedOut = useAuthStore((state) => state.hasLoggedOut);
  const setHasLoggedOut = useAuthStore((state) => state.setHasLoggedOut);

  useEffect(() => {
    if (pathname === "/" && hasLoggedOut) setHasLoggedOut(false);
  }, [pathname, hasLoggedOut, setHasLoggedOut]);

  useEffect(() => {
    const restoreSession = async () => {
      useAuthStore.getState().setIsLoading(true);

      try {
        const accessToken = await refreshAccessToken();
        useAuthStore.getState().setAccessToken(accessToken);

        const user = await queryClient.query({
          queryKey: ["currentUser"],
          queryFn: getCurrentUser,
          meta: { requiresAuth: true },
          staleTime: 0,
        });

        useAuthStore.getState().setAuth(accessToken, user);
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          resetUserSession(queryClient);
        }
      } finally {
        useAuthStore.getState().setIsLoading(false);
        setIsSessionReady(true);
      }
    };

    restoreSession();
  }, [queryClient]);

  if (!isSessionReady) {
    return <Loader position="fixed" label="Loading your session" />;
  }

  return children;
};

export default AuthProvider;
