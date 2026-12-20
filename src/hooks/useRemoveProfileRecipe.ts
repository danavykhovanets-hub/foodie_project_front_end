"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { getCurrentUser } from "@/services/authService";
import { deleteRecipe, removeFavorite } from "@/services/recipeService";

import { normalizeApiError } from "@/lib/api";
import { useAuthStore } from "@/store";

import type { UserData } from "@/types/user";
import type { UserRecipesPage } from "@/types/recipe";
import type { ProfileRecipeTab } from "./useProfileRecipes";

export const REMOVE_PROFILE_RECIPE_KEY = ["profileRecipe", "remove"];

// 404 on deleting an own recipe means it is already gone (e.g. deleted in another tab).
export const isRecipeAlreadyDeleted = (tab: ProfileRecipeTab, error: unknown) =>
  tab === "recipes" && normalizeApiError(error).status === 404;

export function useRemoveProfileRecipe(
  profileId: string,
  tab: ProfileRecipeTab,
) {
  const queryClient = useQueryClient();

  // fetchQuery (not invalidate + getQueryData): refetches even when no
  // component observes ["currentUser"], so authStore never gets stale data.
  const syncCurrentUser = async () => {
    try {
      const refreshedUser = await queryClient.fetchQuery({
        queryKey: ["currentUser"],
        queryFn: getCurrentUser,
        staleTime: 0,
        meta: { requiresAuth: true },
      });

      if (
        refreshedUser.id === profileId &&
        useAuthStore.getState().user?.id === profileId
      ) {
        useAuthStore.setState({ user: refreshedUser });
      }
    } catch {
      // Keep the optimistic user; the next currentUser fetch will reconcile it.
    }
  };

  return useMutation({
    mutationKey: REMOVE_PROFILE_RECIPE_KEY,
    networkMode: "always",

    mutationFn: async (recipeId: string) => {
      const currentUser = useAuthStore.getState().user;

      if (currentUser?.id !== profileId) {
        throw new Error(
          "You cannot remove recipes from another user's profile",
        );
      }

      if (tab === "recipes") {
        await deleteRecipe(recipeId);
      } else {
        await removeFavorite(recipeId);
      }
    },

    onSuccess: async (_, recipeId) => {
      const currentUser = useAuthStore.getState().user;

      if (!currentUser || currentUser.id !== profileId) return;

      const favoriteIds = currentUser.favoriteIds.filter(
        (id) => id !== recipeId,
      );

      const updatedUser: UserData = {
        ...currentUser,
        favoriteIds,
        favoritesCount: favoriteIds.length,
        recipesCount:
          tab === "recipes"
            ? Math.max(0, currentUser.recipesCount - 1)
            : currentUser.recipesCount,
      };

      useAuthStore.setState({ user: updatedUser });

      queryClient.setQueryData(["currentUser"], updatedUser);

      queryClient.setQueriesData<UserRecipesPage>(
        {
          queryKey:
            tab === "favorites"
              ? ["recipes", "profile", profileId, "favorites"]
              : ["recipes", "profile", profileId],
        },
        (previous) => {
          if (!previous) return previous;

          const containsRecipe = previous.data.some(
            (recipe) => recipe.id === recipeId,
          );

          if (!containsRecipe) return previous;

          const total = Math.max(0, previous.pagination.total - 1);

          return {
            ...previous,
            data: previous.data.filter((recipe) => recipe.id !== recipeId),
            pagination: {
              ...previous.pagination,
              total,
              totalPages: Math.ceil(total / previous.pagination.perPage),
            },
          };
        },
      );

      if (tab === "favorites") {
        await queryClient.invalidateQueries({
          queryKey: ["recipes", "profile", profileId, "favorites"],
        });

        await queryClient.invalidateQueries({
          queryKey: ["recipes", "popular"],
        });
      } else {
        await queryClient.invalidateQueries({
          queryKey: ["recipes"],
        });
      }

      await syncCurrentUser();

      toast.success(
        tab === "recipes"
          ? "Recipe deleted successfully"
          : "Recipe removed from favorites",
      );
    },

    onError: async (error) => {
      toast.error(normalizeApiError(error).message);

      if (!isRecipeAlreadyDeleted(tab, error)) return;

      await queryClient.invalidateQueries({ queryKey: ["recipes"] });
      await syncCurrentUser();
    },
  });
}
