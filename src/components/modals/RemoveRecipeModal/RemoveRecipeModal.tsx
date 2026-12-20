"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import {
  isRecipeAlreadyDeleted,
  useRemoveProfileRecipe,
} from "@/hooks/useRemoveProfileRecipe";

import { useModalStore, type RemoveRecipePayload } from "@/store";

import { MainTitle } from "@/components/common/MainTitle";
import { Subtitle } from "@/components/common/Subtitle";
import { Button } from "@/components/buttons/Button";

import css from "./RemoveRecipeModal.module.css";

export const REMOVE_RECIPE_TITLE_ID = "remove-recipe-modal-title";

export const RemoveRecipeModal = () => {
  const modal = useModalStore((state) => state.modal);

  if (modal?.type !== "removeRecipe") return null;

  return (
    <RemoveRecipeConfirm key={modal.payload.recipeId} {...modal.payload} />
  );
};

const RemoveRecipeConfirm = ({
  recipeId,
  title,
  profileId,
  tab,
}: RemoveRecipePayload) => {
  const pathname = usePathname();
  const initialPathnameRef = useRef(pathname);
  const closeModal = useModalStore((state) => state.closeModal);

  const { mutateAsync, isPending } = useRemoveProfileRecipe(profileId, tab);

  useEffect(() => {
    if (pathname !== initialPathnameRef.current) closeModal();
  }, [pathname, closeModal]);

  // The modal may have been replaced by another one while the request was pending.
  const closeIfStillOpen = () => {
    const { modal } = useModalStore.getState();

    if (modal?.type === "removeRecipe" && modal.payload.recipeId === recipeId) {
      closeModal();
    }
  };

  const handleConfirm = async () => {
    if (isPending) return;

    try {
      await mutateAsync(recipeId);
      closeIfStillOpen();
    } catch (error) {
      // Already deleted elsewhere: the hook has resynced the data, nothing left to confirm.
      if (isRecipeAlreadyDeleted(tab, error)) closeIfStillOpen();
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
