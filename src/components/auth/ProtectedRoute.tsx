"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { useAuthStore, useModalStore } from "@/store";

import { buildLoginRedirectUrl } from "@/lib/auth/returnTo";

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const router = useRouter();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const openModal = useModalStore((state) => state.openModal);

  useEffect(() => {
    if (isLoading || isAuthenticated) return;

    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    router.replace(buildLoginRedirectUrl(currentUrl));
    openModal("signIn");
  }, [isLoading, isAuthenticated, openModal, router]);

  if (isLoading || !isAuthenticated) {
    return null;
  }

  return children;
};
