"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import AutoHeight from "embla-carousel-auto-height";

import type { Testimonial } from "@/types/testimonial";

import css from "./TestimonialsSlider.module.css";

const AUTOPLAY_DELAY_MS = 5000;

interface TestimonialsSliderProps {
  testimonials: Testimonial[];
}

export default function TestimonialsSlider({
  testimonials,
}: TestimonialsSliderProps) {
  // Lazy init keeps one plugin instance for the component's lifetime.
  const [plugins] = useState(() => [
    Autoplay({
      delay: AUTOPLAY_DELAY_MS,
      // Keep autoplaying after a swipe or a dot click instead of stopping for good.
      stopOnInteraction: false,
      // Pause while the user is reading (hover). Listen on the whole slider,
      // not only the viewport, so hovering the dots pauses it too.
      stopOnMouseEnter: true,
      rootNode: (emblaRoot) => emblaRoot.parentElement,
      // Keyboard focus is handled below for the whole slider (dots included).
      stopOnFocusIn: false,
      breakpoints: {
        "(prefers-reduced-motion: reduce)": { active: false },
      },
    }),
    // Size the track to the active slide, so the dots always sit 40px under
    // the author however long the message is.
    AutoHeight(),
  ]);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, plugins);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());

    emblaApi.on("select", onSelect).on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi]);

  // Pause autoplay while keyboard focus is inside the slider (e.g. tabbing
  // through the dots). Mouse clicks don't count: they're covered by the hover
  // pause, and a clicked dot keeps focus, which would block autoplay for good.
  useEffect(() => {
    const slider = sliderRef.current;
    const autoplay = emblaApi?.plugins().autoplay;
    if (!slider || !autoplay) return;

    // Only resume what we paused: play() must not run when the plugin is
    // inactive (reduced motion, a single slide).
    let pausedByFocus = false;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const onFocusIn = (event: FocusEvent) => {
      if (pausedByFocus) return;
      if (!(event.target as Element).matches(":focus-visible")) return;
      if (!autoplay.isPlaying()) return;

      pausedByFocus = true;
      autoplay.stop();
    };

    const onFocusOut = (event: FocusEvent) => {
      if (!pausedByFocus) return;
      if (slider.contains(event.relatedTarget as Node | null)) return;

      pausedByFocus = false;
      if (!slider.matches(":hover")) autoplay.play();
    };

    // The plugin resumes on mouseleave regardless of focus: stop it again
    // once its own handler has run.
    const onMouseLeave = () => {
      if (!pausedByFocus) return;

      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => autoplay.stop());
    };

    slider.addEventListener("focusin", onFocusIn);
    slider.addEventListener("focusout", onFocusOut);
    slider.addEventListener("mouseleave", onMouseLeave);

    return () => {
      clearTimeout(timeoutId);
      slider.removeEventListener("focusin", onFocusIn);
      slider.removeEventListener("focusout", onFocusOut);
      slider.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;

      emblaApi.scrollTo(index);
      // Restart the countdown so the chosen testimonial gets the full delay.
      emblaApi.plugins().autoplay?.reset();
    },
    [emblaApi],
  );

  const hasPagination = testimonials.length > 1;

  return (
    <div
      ref={sliderRef}
      className={css.slider}
      role="region"
      aria-roledescription="carousel"
      aria-label="Customer testimonials"
    >
      <svg className={css.quote} width="59" height="48" aria-hidden="true">
        <use href="/assets/sprite.svg#icon-quote" />
      </svg>

      <div className={css.viewport} ref={emblaRef}>
        <ul className={css.container} aria-live="off">
          {testimonials.map(({ id, testimonial, owner }, index) => (
            <li key={id} className={css.slide}>
              <div
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${testimonials.length}`}
              >
                <figure className={css.figure}>
                  <blockquote className={css.text}>
                    <p>{testimonial}</p>
                  </blockquote>
                  <figcaption className={css.author}>{owner.name}</figcaption>
                </figure>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {hasPagination && (
        <div className={css.dots}>
          {testimonials.map(({ id }, index) => {
            const isActive = index === selectedIndex;

            return (
              <button
                key={id}
                type="button"
                className={`${css.dot} ${isActive ? css.dotActive : ""}`}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => scrollTo(index)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
