"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { deleteRecipe, removeFavorite } from "@/services/recipeService";

import { normalizeApiError } from "@/lib/api";
import { useAuthStore } from "@/store";

import type { UserData } from "@/types/user";
import type { UserRecipesPage } from "@/types/recipe";
import type { ProfileRecipeTab } from "./useProfileRecipes";

export const REMOVE_PROFILE_RECIPE_KEY = ["profileRecipe", "remove"];

export function useRemoveProfileRecipe(
  profileId: string,
  tab: ProfileRecipeTab,
) {
  const queryClient = useQueryClient();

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

      await queryClient.invalidateQueries({
        queryKey: ["currentUser"],
      });

      const refreshedUser = queryClient.getQueryData<UserData>(["currentUser"]);

      if (
        refreshedUser?.id === profileId &&
        useAuthStore.getState().user?.id === profileId
      ) {
        useAuthStore.setState({ user: refreshedUser });
      }

      toast.success(
        tab === "recipes"
          ? "Recipe deleted successfully"
          : "Recipe removed from favorites",
      );
    },

    onError: (error) => {
      toast.error(normalizeApiError(error).message);
    },
  });
}
