"use client";

import { useQuery } from "@tanstack/react-query";

import {
  getMyRecipes,
  getFavoriteRecipes,
  getRecipes,
} from "@/services/recipeService";

import { useAuthStore } from "@/store";

import type { UserRecipesPage } from "@/types/recipe";

export type ProfileRecipeTab = "recipes" | "favorites";

const RECIPES_PER_PAGE = 9;

export function useProfileRecipes(
  profileId: string,
  tab: ProfileRecipeTab,
  page: number,
) {
  const currentUserId = useAuthStore((state) => state.user?.id);

  const isOwnProfile = currentUserId === profileId;

  const query = useQuery<UserRecipesPage>({
    queryKey: ["recipes", "profile", profileId, tab, page],

    queryFn: ({ signal }) => {
      if (tab === "favorites") {
        return getFavoriteRecipes(page, RECIPES_PER_PAGE, signal);
      }

      if (isOwnProfile) {
        return getMyRecipes(page, RECIPES_PER_PAGE, signal);
      }

      return getRecipes(
        {
          ownerId: profileId,
          page,
          limit: RECIPES_PER_PAGE,
        },
        signal,
      );
    },

    enabled: Boolean(
      currentUserId && profileId && (tab === "recipes" || isOwnProfile),
    ),

    meta: {
      requiresAuth: true,
    },
  });

  return {
    ...query,
    isOwnProfile,
  };
}
