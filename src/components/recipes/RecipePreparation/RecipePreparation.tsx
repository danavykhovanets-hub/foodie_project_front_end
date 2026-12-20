"use client";

import { Button } from "@/components/buttons/Button";
import { useRecipeFavorite } from "@/hooks/useRecipeFavorite";
import css from "./RecipePreparation.module.css";

interface RecipePreparationProps {
  recipeId: string;
  instructions: string;
}

export default function RecipePreparation({
  recipeId,
  instructions,
}: RecipePreparationProps) {
  const { isFavorite, toggleFavorite, isAuthLoading, isPending } =
    useRecipeFavorite(recipeId);
  const paragraphs = instructions
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className={css.wrapper}>
      <section className={css.section} aria-labelledby="recipe-preparation">
        <h2 id="recipe-preparation" className={css.heading}>
          Recipe preparation
        </h2>
        {paragraphs.map((paragraph, index) => (
          <p key={index} className={css.text}>
            {paragraph}
          </p>
        ))}
      </section>
      <Button
        grayBordered={!isFavorite}
        darkGrayBordered={isFavorite}
        disabled={isAuthLoading || isPending}
        isLoading={isPending}
        onClick={toggleFavorite}
      >
        {isPending
          ? "Updating favorites..."
          : isFavorite
            ? "Remove from favorites"
            : "Add to favorites"}
      </Button>
    </div>
  );
}
