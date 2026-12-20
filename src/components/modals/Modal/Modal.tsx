"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useIsMutating } from "@tanstack/react-query";

import css from "./Modal.module.css";

import { useModalStore, type ModalType } from "@/store/modalStore";
import { useAuthStore } from "@/store/authStore";
import { REMOVE_PROFILE_RECIPE_KEY } from "@/hooks/useRemoveProfileRecipe";

import { IconButton } from "@/components/buttons/IconButton";
import { SignInModal, SIGN_IN_TITLE_ID } from "../SignInModal";
import { SignUpModal, SIGN_UP_TITLE_ID } from "../SignUpModal";
import { LogOutModal, LOG_OUT_TITLE_ID } from "../LogOutModal";
import {
  RemoveRecipeModal,
  REMOVE_RECIPE_TITLE_ID,
} from "../RemoveRecipeModal";
import {
  UnfollowUserModal,
  UNFOLLOW_USER_TITLE_ID,
} from "../UnfollowUserModal";

// Every dialog is named by its visible title.
const modalAccessibleNames = {
  signIn: { "aria-labelledby": SIGN_IN_TITLE_ID },
  signUp: { "aria-labelledby": SIGN_UP_TITLE_ID },
  logOut: { "aria-labelledby": LOG_OUT_TITLE_ID },
  removeRecipe: { "aria-labelledby": REMOVE_RECIPE_TITLE_ID },
  unfollowUser: { "aria-labelledby": UNFOLLOW_USER_TITLE_ID },
} satisfies Record<ModalType, { "aria-labelledby": string }>;

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  'input:not([disabled]):not([type="hidden"])',
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

const getFocusableElements = (container: HTMLElement) =>
  Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter((element) => element.getClientRects().length > 0);

export const Modal = () => {
  const activeModal = useModalStore((state) => state.modal?.type ?? null);
  const closeModal = useModalStore((state) => state.closeModal);
  const unfollowUserId = useModalStore((state) =>
    state.modal?.type === "unfollowUser"
      ? state.modal.payload.userId
      : undefined,
  );
  const currentUserId = useAuthStore((state) => state.user?.id);
  const isMouseDownOnBackdrop = useRef(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const isAuthMutationPending = useIsMutating({ mutationKey: ["auth"] }) > 0;
  const isAuthModalPending =
    ["signIn", "signUp", "logOut"].includes(activeModal ?? "") &&
    isAuthMutationPending;

  const isRemovePending =
    useIsMutating({ mutationKey: REMOVE_PROFILE_RECIPE_KEY }) > 0;

  // Exact key of useFollowUser: a previous unfollow may still be refetching.
  const isUnfollowPending =
    useIsMutating({
      mutationKey: ["users", "follow", currentUserId, unfollowUserId],
      exact: true,
    }) > 0;

  const isModalPending =
    isAuthModalPending ||
    (activeModal === "removeRecipe" && isRemovePending) ||
    (activeModal === "unfollowUser" && isUnfollowPending);

  useEffect(() => {
    const modal = modalRef.current;

    if (!activeModal || !modal) return;

    const trigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    (getFocusableElements(modal)[0] ?? modal).focus();

    return () => {
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [activeModal]);

  useEffect(() => {
    if (!activeModal) return;

    const trapFocus = (event: KeyboardEvent) => {
      const modal = modalRef.current;

      if (!modal) return;

      const focusable = getFocusableElements(modal);

      if (focusable.length === 0) {
        event.preventDefault();
        modal.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (!modal.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && (active === first || active === modal)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isModalPending) {
        closeModal();
      }

      if (event.key === "Tab") trapFocus(event);
    };

    window.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeModal, closeModal, isModalPending]);

  const handleBackdropMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    isMouseDownOnBackdrop.current =
      event.button === 0 && event.target === event.currentTarget;
  };

  const handleBackdropMouseUp = (event: React.MouseEvent<HTMLDivElement>) => {
    if (
      event.button === 0 &&
      isMouseDownOnBackdrop.current &&
      event.target === event.currentTarget &&
      !isModalPending
    ) {
      closeModal();
    }
    isMouseDownOnBackdrop.current = false;
  };

  if (!activeModal) return null;

  const modalContent = {
    signIn: <SignInModal />,
    signUp: <SignUpModal />,
    logOut: <LogOutModal />,
    removeRecipe: <RemoveRecipeModal />,
    unfollowUser: <UnfollowUserModal />,
  } satisfies Record<ModalType, React.ReactNode>;

  const modalSizes = {
    signIn: css.signInModal,
    signUp: css.signUpModal,
    logOut: "",
    removeRecipe: "",
    unfollowUser: "",
  } satisfies Record<ModalType, React.ReactNode>;

  return createPortal(
    <div
      className={css.backdrop}
      role="dialog"
      aria-modal="true"
      {...modalAccessibleNames[activeModal]}
      onMouseDown={handleBackdropMouseDown}
      onMouseUp={handleBackdropMouseUp}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className={`${css.modal} ${modalSizes[activeModal]}`}
      >
        <IconButton
          icon="icon-ingredient-remove"
          aria-label="Close modal"
          className={css.modalIcon}
          style={{ border: "none" }}
          disabled={isModalPending}
          onClick={() => {
            if (!isModalPending) closeModal();
          }}
        />
        {modalContent[activeModal]}
      </div>
    </div>,
    document.body,
  );
};
