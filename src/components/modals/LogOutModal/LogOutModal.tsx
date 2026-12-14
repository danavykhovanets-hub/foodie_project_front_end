"use client";

import { useModalStore } from "@/store/modalStore";

import { MainTitle } from "@/components/common/MainTitle";

export const LogOutModal = () => {
  const closeModal = useModalStore((state) => state.closeModal);

  return (
    <>
      <MainTitle
        fontSize={{ mobile: "28px", tablet: "32px", desktop: "32px" }}
        lineHeight={{ mobile: 1.14, tablet: 1.25, desktop: 1.25 }}
      >
        Log out
      </MainTitle>

      {/*TODO: Implement logout modal logic */}

      <button type="button">Log Out</button>

      <button type="button" onClick={closeModal}>
        Cancel
      </button>
    </>
  );
};
