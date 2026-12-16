// `sizes` for <RecipeImage>. Widths are the slot maximums from the layout
// (card 343px, recipe page photo 704px); below 375px the layout is fluid
// inside the 16px container padding.
export const IMAGE_SIZES = {
  recipeCard: "(min-width: 375px) 343px, calc(100vw - 32px)",
  recipePage:
    "(min-width: 768px) 704px, (min-width: 375px) 343px, calc(100vw - 32px)",
} as const;
