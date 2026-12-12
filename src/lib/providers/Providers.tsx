"use client";

import type { ReactNode } from "react";

import QueryProvider from "./QueryProvider";
import ToastProvider from "./ToastProvider";

// All global client-side providers in one place.
// Add new ones here, not in layout.tsx, so the root layout stays a Server Component.
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      {children}
      <ToastProvider />
    </QueryProvider>
  );
}