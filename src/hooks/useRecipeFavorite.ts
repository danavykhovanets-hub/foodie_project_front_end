import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { normalizeApiError } from "@/lib/api";
import {
  addFavorite,
  getFavoriteIds,
  removeFavorite,
} from "@/services/recipeService";
import { useAuthStore, useModalStore } from "@/store";

export function useRecipeFavorite(recipeId: string) {
  const userId = useAuthStore((state) => state.user?.id);
  const openModal = useModalStore((state) => state.openModal);
  const client = useQueryClient();
  const queryKey = ["recipes", "favoriteIds", userId];
  const favorites = useQuery({
    queryKey,
    queryFn: ({ signal }) => getFavoriteIds(signal),
    enabled: !!userId,
    meta: { requiresAuth: true },
  });
  const isFavorite = favorites.data?.includes(recipeId) ?? false;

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
      if (useAuthStore.getState().user?.id !== userId) return;
      const updatedIds = client.setQueryData<string[]>(queryKey, (ids) => {
        if (!ids) return;
        const others = ids.filter((id) => id !== recipeId);
        return result === "removed" ? others : [...others, recipeId];
      });
      const { user } = useAuthStore.getState();
      if (user && updatedIds) {
        useAuthStore.setState({
          user: { ...user, favoritesCount: updatedIds.length },
        });
      }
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
      void client.invalidateQueries({ queryKey: ["currentUser"] });
    },
    onError: (error) => {
      if (useAuthStore.getState().user?.id !== userId) return;
      toast.error(normalizeApiError(error).message);
      void client.invalidateQueries({ queryKey });
    },
  });

  function toggleFavorite() {
    if (!userId) {
      openModal("signIn");
    } else if (!favorites.data) {
      void favorites.refetch().then(({ isError }) => {
        if (useAuthStore.getState().user?.id !== userId) return;
        if (isError) toast.error("Could not load favorites. Please try again.");
        else toast.success("Favorites refreshed.");
      });
    } else {
      mutation.mutate(isFavorite);
    }
  }

  return {
    isFavorite,
    toggleFavorite,
    needsRetry: !!userId && favorites.isError && !favorites.data,
    isPending: !!userId && (favorites.isFetching || mutation.isPending),
  };
}
