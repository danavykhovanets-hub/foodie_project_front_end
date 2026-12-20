"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";

import AddRecipeForm from "@/components/AddRecipeForm/AddRecipeForm";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import ErrorState from "@/components/common/ErrorState/ErrorState";
import { Loader } from "@/components/layout/Loader";
import { ERROR_MESSAGES } from "@/constants/errorMessages";
import { normalizeApiError } from "@/lib/api";
import { getRecipeById } from "@/services/recipeService";
import { useAuthStore } from "@/store";

import css from "./EditRecipe.module.css";

export default function EditRecipe({ id }: { id: string }) {
  const router = useRouter();
  const userId = useAuthStore((state) => state.user?.id);

  const {
    data: recipe,
    isFetchedAfterMount,
    isFetching,
    error,
    refetch,
  } = useQuery({
    queryKey: ["recipe", id],
    queryFn: ({ signal }) => getRecipeById(id, signal),
    // The form is built once from the data, so a cached copy must not be used.
    refetchOnMount: "always",
  });

  const status = error ? normalizeApiError(error).status : null;
  // The backend answers 400 for an id that fails its format check.
  const isNotFound = status === 404 || status === 400;
  const isForeign = Boolean(recipe && userId && recipe.owner.id !== userId);

  useEffect(() => {
    if (!isForeign) return;

    toast.error("You can only edit your own recipes", {
      id: "recipe-edit-forbidden",
    });
    // replace: going back must not return to this page and redirect again.
    router.replace(`/recipe/${id}`);
  }, [isForeign, id, router]);

  if (!isFetchedAfterMount && !error) {
    return <Loader position="section" />;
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

  if (!userId || isForeign) {
    return <Loader position="section" />;
  }

  return <AddRecipeForm key={recipe.id} recipe={recipe} />;
}
