"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { useIsMutating } from "@tanstack/react-query";

import css from "./Modal.module.css";

import { useModalStore, type ModalType } from "@/store/modalStore";

import { IconButton } from "@/components/buttons/IconButton";
import { SignInModal } from "../SignInModal";
import { SignUpModal } from "../SignUpModal";
import { LogOutModal } from "../LogOutModal";

export const Modal = () => {
  const activeModal = useModalStore((state) => state.activeModal);
  const closeModal = useModalStore((state) => state.closeModal);

  const isAuthMutationPending = useIsMutating({ mutationKey: ["auth"] }) > 0;
  const isAuthModalPending =
    ["signIn", "signUp", "logOut"].includes(activeModal ?? "") &&
    isAuthMutationPending;

  useEffect(() => {
    if (!activeModal) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isAuthModalPending) {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeModal, closeModal, isAuthModalPending]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && !isAuthModalPending) {
      closeModal();
    }
  };

  if (!activeModal) return null;

  const modalContent = {
    signIn: <SignInModal />,
    signUp: <SignUpModal />,
    logOut: <LogOutModal />,
  } satisfies Record<ModalType, React.ReactNode>;

  const modalSizes = {
    signIn: css.signInModal,
    signUp: css.signUpModal,
    logOut: "",
  } satisfies Record<ModalType, React.ReactNode>;

  return createPortal(
    <div
      className={css.backdrop}
      role="dialog"
      aria-modal="true"
      onClick={handleBackdropClick}
    >
      <div className={`${css.modal} ${modalSizes[activeModal]}`}>
        <IconButton
          icon="icon-ingredient-remove"
          aria-label="Close modal"
          className={css.modalIcon}
          style={{ border: "none" }}
          disabled={isAuthModalPending}
          onClick={() => {
            if (!isAuthModalPending) closeModal();
          }}
        />
        {modalContent[activeModal]}
      </div>
    </div>,
    document.body,
  );
};
