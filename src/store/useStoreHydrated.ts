"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function useStoreHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
