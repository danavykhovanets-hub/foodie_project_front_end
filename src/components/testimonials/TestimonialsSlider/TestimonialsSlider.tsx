"use client";

import { useCallback, useEffect, useState } from "react";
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
      // Pause while the user is reading (hover) or navigating with the keyboard.
      stopOnMouseEnter: true,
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

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());

    emblaApi.on("select", onSelect).on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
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
            <li
              key={id}
              className={css.slide}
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
