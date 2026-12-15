"use client";

import type { ReactNode } from "react";

import QueryProvider from "./QueryProvider";
import ToastProvider from "./ToastProvider";
import ApiProvider from "./ApiProvider";
import AuthProvider from "./AuthProvider";

// All global client-side providers in one place.
// Add new ones here, not in layout.tsx, so the root layout stays a Server Component.
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <ApiProvider>
        <AuthProvider>{children}</AuthProvider>
        <ToastProvider />
      </ApiProvider>
    </QueryProvider>
  );
}
