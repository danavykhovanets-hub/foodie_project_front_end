"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";

import Breadcrumbs from "@/components/common/Breadcrumbs/Breadcrumbs";
import ContentImage from "@/components/common/ContentImage";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import ErrorState from "@/components/common/ErrorState/ErrorState";
import RecipeIngredients from "@/components/recipes/RecipeIngredients/RecipeIngredients";
import RecipeMainInfo from "@/components/recipes/RecipeMainInfo/RecipeMainInfo";
import RecipePreparation from "@/components/recipes/RecipePreparation/RecipePreparation";
import { ERROR_MESSAGES } from "@/constants/errorMessages";
import { normalizeApiError } from "@/lib/api";
import { getRecipeById } from "@/services/recipeService";
import { IMAGE_SIZES } from "@/utils/images/imageSizes";
import css from "./RecipeInfo.module.css";

export default function RecipeInfo({ id }: { id: string }) {
  const {
    data: recipe,
    isPending,
    isFetching,
    error,
    refetch,
  } = useQuery({
    queryKey: ["recipe", id],
    queryFn: ({ signal }) => getRecipeById(id, signal),
  });
  const [failedPhoto, setFailedPhoto] = useState<string>();

  const status = error ? normalizeApiError(error).status : null;
  // The backend answers 400 for an id that fails its format check.
  const isNotFound = status === 404 || status === 400;

  useEffect(() => {
    if (error && !isNotFound) {
      toast.error(normalizeApiError(error).message, { id: "recipe-load" });
    }
  }, [error, isNotFound]);

  if (isPending) {
    // TODO(Loader): replace with the shared Loader component.
    return <p role="status">Loading…</p>;
  }

  if (!recipe) {
    return isNotFound ? (
      <div className={css.state}>
        <EmptyState message={ERROR_MESSAGES.RECIPE_NOT_FOUND} />
        <Link href="/" className={css.homeLink}>
          Back to home
        </Link>
      </div>
    ) : (
      <ErrorState
        message={ERROR_MESSAGES.RECIPE_LOAD_FAILED}
        onRetry={() => void refetch()}
        isRetrying={isFetching}
      />
    );
  }

  const photoKey = JSON.stringify([recipe.thumb, recipe.thumbPublicId]);
  const showPlaceholder = failedPhoto === photoKey;

  return (
    <>
      <Breadcrumbs
        className={css.breadcrumbs}
        items={[{ label: "Home", href: "/" }, { label: recipe.title }]}
      />
      <div className={css.content}>
        <div
          className={css.photo}
          onErrorCapture={() => setFailedPhoto(photoKey)}
        >
          <ContentImage
            src={showPlaceholder ? null : recipe.thumb}
            publicId={showPlaceholder ? null : recipe.thumbPublicId}
            placeholder="recipe"
            alt={recipe.title}
            sizes={IMAGE_SIZES.recipePage}
            preload
            fill
          />
        </div>
        <div className={css.details}>
          <RecipeMainInfo recipe={recipe} />
          <RecipeIngredients ingredients={recipe.ingredients} />
          <RecipePreparation
            recipeId={recipe.id}
            instructions={recipe.instructions}
          />
        </div>
      </div>
    </>
  );
}
