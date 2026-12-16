"use client";
import { useModalStore } from "@/store";

import { MainTitle } from "@/components/common/MainTitle";

export const SignUpModal = () => {
  const openModal = useModalStore((state) => state.openModal);

  return (
    <>
      <MainTitle
        fontSize={{ mobile: "28px", tablet: "32px", desktop: "32px" }}
        lineHeight={{ mobile: 1.14, tablet: 1.25, desktop: 1.25 }}
      >
        Sign up
      </MainTitle>

      {/*TODO: Implement register modal logic */}

      <p>
        I already have an account?
        <button type="button" onClick={() => openModal("signIn")}>
          Sign in
        </button>
      </p>
    </>
  );
};
