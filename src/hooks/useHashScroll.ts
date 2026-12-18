"use client";

import { useEffect } from "react";

// The App Router scrolls to the hash while the section may still be short
// (data loading), and the browser's own fragment scroll runs before
// AuthProvider renders anything, so scroll again once the content is ready.
export function useHashScroll(id: string, isReady: boolean) {
  useEffect(() => {
    if (!isReady || window.location.hash !== `#${id}`) return;

    document.getElementById(id)?.scrollIntoView();

    // Without the hash, going back to this entry keeps the restored position.
    const { pathname, search } = window.location;
    window.history.replaceState(window.history.state, "", pathname + search);
  }, [id, isReady]);
}
