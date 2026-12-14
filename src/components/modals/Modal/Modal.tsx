"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";

import css from "./Modal.module.css";

import { IconButton } from "@/components/buttons/IconButton";

export interface ModalProps {
  children: React.ReactNode;
  isOpen: boolean;
  closeModalCallback: () => void;
  className?: string;
}

export const Modal = ({
  children,
  isOpen,
  closeModalCallback,
  className,
}: ModalProps) => {
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      closeModalCallback();
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModalCallback();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [closeModalCallback, isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className={css.backdrop}
      role="dialog"
      aria-modal="true"
      onClick={handleBackdropClick}
    >
      <div className={`${css.modal} ${className ?? ""}`}>
        <IconButton
          icon="icon-ingredient-remove"
          aria-label={"Close modal"}
          className={css.modalIcon}
          style={{ border: "none" }}
          onClick={() => closeModalCallback()}
        />
        {children}
      </div>
    </div>,
    document.body,
  );
};
