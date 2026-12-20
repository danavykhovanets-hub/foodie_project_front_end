"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { useFollowUser } from "@/hooks/useFollowUser";

import { useModalStore, type UnfollowUserPayload } from "@/store";

import { MainTitle } from "@/components/common/MainTitle";
import { Subtitle } from "@/components/common/Subtitle";
import { Button } from "@/components/buttons/Button";

import css from "./UnfollowUserModal.module.css";

export const UNFOLLOW_USER_TITLE_ID = "unfollow-user-modal-title";

export const UnfollowUserModal = () => {
  const modal = useModalStore((state) => state.modal);

  if (modal?.type !== "unfollowUser") return null;

  return <UnfollowUserConfirm key={modal.payload.userId} {...modal.payload} />;
};

const UnfollowUserConfirm = ({ userId, name }: UnfollowUserPayload) => {
  const pathname = usePathname();
  const initialPathnameRef = useRef(pathname);
  const closeModal = useModalStore((state) => state.closeModal);

  const { isFollowing, toggleFollow, isPending } = useFollowUser(userId);

  useEffect(() => {
    if (pathname !== initialPathnameRef.current) closeModal();
  }, [pathname, closeModal]);

  useEffect(() => {
    if (isFollowing) return;

    // The modal may have been replaced by another one while the request was pending.
    const { modal } = useModalStore.getState();

    if (modal?.type === "unfollowUser" && modal.payload.userId === userId) {
      closeModal();
    }
  }, [isFollowing, userId, closeModal]);

  return (
    <>
      <div id={UNFOLLOW_USER_TITLE_ID}>
        <MainTitle
          fontSize={{ mobile: "28px", tablet: "32px", desktop: "32px" }}
          lineHeight={{ mobile: 1.14, tablet: 1.25, desktop: 1.25 }}
          className={css.titleModal}
        >
          Unfollow user?
        </MainTitle>
      </div>

      <Subtitle className={css.subtitleModal}>
        You will stop following {name}.
      </Subtitle>

      <Button
        type="button"
        className={css.primaryBtnModal}
        onClick={toggleFollow}
        disabled={isPending}
        isLoading={isPending}
      >
        {isPending ? "Unfollowing..." : "Unfollow"}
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
