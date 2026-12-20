"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

import { useRemoveProfileRecipe } from "@/hooks/useRemoveProfileRecipe";
import { normalizeApiError } from "@/lib/api/errors";

import { useAuthStore, useModalStore, type RemoveRecipePayload } from "@/store";

import { MainTitle } from "@/components/common/MainTitle";
import { Subtitle } from "@/components/common/Subtitle";
import { Button } from "@/components/buttons/Button";

import type { UserData } from "@/types/user";

import css from "./RemoveRecipeModal.module.css";

export const REMOVE_RECIPE_TITLE_ID = "remove-recipe-modal-title";

export const RemoveRecipeModal = () => {
  const payload = useModalStore((state) => state.removeRecipe);

  if (!payload) return null;

  return <RemoveRecipeConfirm key={payload.recipeId} {...payload} />;
};

const RemoveRecipeConfirm = ({
  recipeId,
  title,
  profileId,
  tab,
}: RemoveRecipePayload) => {
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const initialPathnameRef = useRef(pathname);
  const closeModal = useModalStore((state) => state.closeModal);

  const { mutateAsync, isPending } = useRemoveProfileRecipe(profileId, tab);

  useEffect(() => {
    if (pathname !== initialPathnameRef.current) closeModal();
  }, [pathname, closeModal]);

  // The modal may have been replaced by another one while the request was pending.
  const closeIfStillOpen = () => {
    if (useModalStore.getState().removeRecipe?.recipeId === recipeId) {
      closeModal();
    }
  };

  const handleConfirm = async () => {
    if (isPending) return;

    try {
      await mutateAsync(recipeId);
      closeIfStillOpen();
    } catch (error) {
      if (tab !== "recipes" || normalizeApiError(error).status !== 404) return;

      closeIfStillOpen();

      await queryClient.invalidateQueries({ queryKey: ["recipes"] });
      await queryClient.invalidateQueries({ queryKey: ["currentUser"] });

      const refreshedUser = queryClient.getQueryData<UserData>(["currentUser"]);

      if (
        refreshedUser?.id === profileId &&
        useAuthStore.getState().user?.id === profileId
      ) {
        useAuthStore.setState({ user: refreshedUser });
      }
    }
  };

  const isRecipesTab = tab === "recipes";

  const modalTitle = isRecipesTab ? "Delete recipe?" : "Remove from favorites?";
  const subtitle = isRecipesTab
    ? `"${title}" will be permanently deleted.`
    : `"${title}" will be removed from your favorites.`;
  const confirmText = isRecipesTab
    ? isPending
      ? "Deleting..."
      : "Delete"
    : isPending
      ? "Removing..."
      : "Remove";

  return (
    <>
      <div id={REMOVE_RECIPE_TITLE_ID}>
        <MainTitle
          fontSize={{ mobile: "28px", tablet: "32px", desktop: "32px" }}
          lineHeight={{ mobile: 1.14, tablet: 1.25, desktop: 1.25 }}
          className={css.titleModal}
        >
          {modalTitle}
        </MainTitle>
      </div>

      <Subtitle className={css.subtitleModal}>{subtitle}</Subtitle>

      <Button
        type="button"
        className={css.primaryBtnModal}
        onClick={handleConfirm}
        disabled={isPending}
        isLoading={isPending}
      >
        {confirmText}
      </Button>

      <Button
        type="button"
        variant="secondary"
        className={css.secondaryBtnModal}
        onClick={closeModal}
        disabled={isPending}
      >
        Cancel
      </Button>
    </>
  );
};
