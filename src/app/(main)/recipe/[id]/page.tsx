import { Suspense } from "react";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";

import { Loader } from "@/components/layout/Loader";
import PopularRecipes from "@/components/recipes/PopularRecipes/PopularRecipes";
import RecipeInfo from "@/components/recipes/RecipeInfo/RecipeInfo";
import { normalizeApiError } from "@/lib/api";
import { createSeoMetadata } from "@/lib/seo/metadata";
import { recipeQueryOptions } from "@/services/recipeService";

async function PrefetchedRecipe({ id }: { id: string }) {
  const queryClient = new QueryClient();

  try {
    await queryClient.query(recipeQueryOptions(id, 8_000));
  } catch (error) {
    const { status } = normalizeApiError(error);
    // Missing recipes retain RecipeInfo's existing client-side not-found flow.
    if (status !== 400 && status !== 404) {
      console.error(
        "Server-side recipe prefetch failed; the client will retry.",
        error,
      );
    }
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <RecipeInfo id={id} />
    </HydrationBoundary>
  );
}

export async function generateMetadata({ params }: PageProps<"/recipe/[id]">) {
  const { id } = await params;

  return createSeoMetadata({
    title: "Recipe Details",
    description:
      "Discover the ingredients and preparation steps for a recipe on Foodies.",
    canonical: `/recipe/${encodeURIComponent(id)}`,
  });
}

export default async function RecipePage({
  params,
}: PageProps<"/recipe/[id]">) {
  const { id } = await params;

  return (
    <>
      <Suspense fallback={<Loader position="section" label="Loading recipe" />}>
        <PrefetchedRecipe id={id} />
      </Suspense>
      <PopularRecipes />
    </>
  );
}
