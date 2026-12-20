import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { normalizeApiError } from "@/lib/api";
import { addFavorite, removeFavorite } from "@/services/recipeService";
import { useAuthStore, useModalStore } from "@/store";

export function useRecipeFavorite(recipeId: string) {
  const userId = useAuthStore((state) => state.user?.id);
  const isAuthLoading = useAuthStore((state) => state.isLoading);
  const openModal = useModalStore((state) => state.openModal);
  const client = useQueryClient();
  const isFavorite = useAuthStore(
    (state) => state.user?.favoriteIds?.includes(recipeId) ?? false,
  );

  const mutation = useMutation({
    mutationKey: ["recipes", "favorite", userId, recipeId],
    mutationFn: async (remove: boolean) => {
      if (remove) {
        await removeFavorite(recipeId);
        return "removed";
      }
      return addFavorite(recipeId);
    },
    onSuccess: (result) => {
      const { user } = useAuthStore.getState();
      if (!user || user.id !== userId) return;

      const favoriteIds = (user.favoriteIds ?? []).filter(
        (id) => id !== recipeId,
      );
      if (result !== "removed") favoriteIds.push(recipeId);
      const updatedUser = {
        ...user,
        favoriteIds,
        favoritesCount: favoriteIds.length,
      };
      useAuthStore.setState({ user: updatedUser });
      client.setQueryData(["currentUser"], updatedUser);
      void client.invalidateQueries({
        queryKey: ["recipes", "profile", userId, "favorites"],
      });

      if (result === "already-saved") {
        toast("Recipe is already in favorites");
        return;
      }
      toast.success(
        result === "removed"
          ? "Recipe removed from favorites"
          : "Recipe added to favorites",
      );
      void client.invalidateQueries({ queryKey: ["recipes", "popular"] });
    },
    onError: (error) => {
      if (useAuthStore.getState().user?.id !== userId) return;
      toast.error(normalizeApiError(error).message);
    },
  });

  function toggleFavorite() {
    if (useAuthStore.getState().isLoading) return;

    if (!userId) {
      openModal("signIn");
    } else {
      mutation.mutate(isFavorite);
    }
  }

  return {
    isFavorite,
    toggleFavorite,
    isAuthLoading,
    isPending: mutation.isPending,
  };
}
