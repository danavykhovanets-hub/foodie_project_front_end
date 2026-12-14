"use client";
import { useModalStore } from "@/store";

import { MainTitle } from "@/components/common/MainTitle";

export const SignInModal = () => {
  const openModal = useModalStore((state) => state.openModal);

  return (
    <>
      <MainTitle
        fontSize={{ mobile: "28px", tablet: "32px", desktop: "32px" }}
        lineHeight={{ mobile: 1.14, tablet: 1.25, desktop: 1.25 }}
      >
        Sign in
      </MainTitle>

      {/*TODO: Implement login modal logic */}

      <p>
        Don`&apos;`t have an account?
        <button type="button" onClick={() => openModal("signUp")}>
          Create an account
        </button>
      </p>
    </>
  );
};
