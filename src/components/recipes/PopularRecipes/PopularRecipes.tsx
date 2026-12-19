"use client";

import { useEffect } from "react";

import EmptyState from "@/components/common/EmptyState/EmptyState";
import ErrorState from "@/components/common/ErrorState/ErrorState";
import RecipeCard from "@/components/common/RecipeCard/RecipeCard";
import { Loader } from "@/components/layout/Loader";
import { usePopularRecipes } from "@/hooks/usePopularRecipes";
import css from "./PopularRecipes.module.css";

export default function PopularRecipes() {
  const { data: recipes, isPending, refetch } = usePopularRecipes();

  // Session restoration delays the heading until after native fragment scrolling.
  useEffect(() => {
    if (!isPending && window.location.hash === "#popular-recipes") {
      document.getElementById("popular-recipes")?.scrollIntoView();
    }
  }, [isPending]);

  return (
    <section className={css.section} aria-labelledby="popular-recipes">
      <h2 id="popular-recipes" className={css.heading}>
        Popular recipes
      </h2>
      {isPending ? (
        <Loader position="section" label="Loading popular recipes" />
      ) : !recipes ? (
        <ErrorState
          message="Could not load popular recipes."
          onRetry={() => void refetch()}
        />
      ) : recipes.length === 0 ? (
        <EmptyState message="No popular recipes yet." />
      ) : (
        <ul className={css.grid}>
          {recipes.map((recipe) => (
            <li key={recipe.id}>
              <RecipeCard recipe={recipe} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
