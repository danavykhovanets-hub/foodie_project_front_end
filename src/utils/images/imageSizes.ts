// `sizes` for <ContentImage>. Widths are the slot maximums from the layout
// (card 343px, recipe page photo 704px); below 375px the layout is fluid
// inside the 16px container padding.
export const IMAGE_SIZES = {
  recipeCard: "(min-width: 375px) 343px, calc(100vw - 32px)",
  recipePage:
    "(min-width: 768px) 704px, (min-width: 375px) 343px, calc(100vw - 32px)",
  // Widest category slot per breakpoint (desktop wide card 590px, tablet
  // full-width card 704px).
  categoryCard:
    "(min-width: 1440px) 590px, (min-width: 768px) 704px, (min-width: 375px) 343px, calc(100vw - 32px)",
} as const;
