"use client";

import { useEffect, useState } from "react";

import { IconButton } from "@/components/buttons/IconButton";

import css from "./ScrollToTopButton.module.css";

const SCROLL_THRESHOLD = 400;

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const update = () => setIsVisible(window.scrollY > SCROLL_THRESHOLD);

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const handleClick = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // "auto" would inherit `scroll-behavior: smooth` from globals.css.
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
    // Without preventScroll the focus jump would cut the smooth scroll short.
    document.getElementById("page-top")?.focus({ preventScroll: true });
  };

  return (
    <div className={isVisible ? css.wrapper : `${css.wrapper} ${css.hidden}`}>
      <IconButton
        icon="icon-arrow-left"
        aria-label="Scroll to top"
        variant="secondary"
        onClick={handleClick}
      />
    </div>
  );
}
