"use client";

import { useMedia } from "react-use";
import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { logout, resetUserSession } from "@/services/authService";
import { normalizeApiError } from "@/lib/api/errors";

import { useModalStore, useAuthStore } from "@/store";

import { MainTitle } from "@/components/common/MainTitle";
import { Subtitle } from "@/components/common/Subtitle";
import { Button } from "@/components/buttons/Button";

import css from "./LogOutModal.module.css";

export const LOG_OUT_TITLE_ID = "log-out-modal-title";

export const LogOutModal = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const closeModal = useModalStore((state) => state.closeModal);

  const { mutateAsync, isPending } = useMutation({
    mutationKey: ["auth", "logout"],
    mutationFn: logout,
  });

  const handleLogout = async () => {
    try {
      await mutateAsync();
      toast.success("You have successfully logged out.");
    } catch (error) {
      const apiError = normalizeApiError(error);

      toast.error(
        `Failed to log out: ${apiError.message}. You have been logged out locally.`,
      );
    } finally {
      useAuthStore.getState().setHasLoggedOut(true);
      resetUserSession(queryClient);
      closeModal();
      router.replace("/");
    }
  };

  const isTabletOrLarger = useMedia("(min-width: 768px)");
  const modalTitle = isTabletOrLarger ? "Are you logging out?" : "Log out";
  const buttonText = isPending ? "Logging out..." : "Log Out";

  return (
    <>
      <div id={LOG_OUT_TITLE_ID}>
        <MainTitle
          fontSize={{ mobile: "28px", tablet: "32px", desktop: "32px" }}
          lineHeight={{ mobile: 1.14, tablet: 1.25, desktop: 1.25 }}
          className={css.titleModal}
        >
          {modalTitle}
        </MainTitle>
      </div>

      <Subtitle className={css.subtitleModal}>
        You can always log back in at any time.
      </Subtitle>

      <Button
        type="button"
        className={css.primaryBtnModal}
        onClick={handleLogout}
        disabled={isPending}
        isLoading={isPending}
      >
        {buttonText}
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
