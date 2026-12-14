"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { useModalStore, useAuthStore } from "@/store";
import { getSafeReturnTo } from "@/lib/auth/returnTo";

import { MainTitle } from "@/components/common/MainTitle";

export const SignInModal = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const openModal = useModalStore((state) => state.openModal);
  const closeModal = useModalStore((state) => state.closeModal);

  useEffect(() => {
    if (!isAuthenticated) return;

    const returnTo = getSafeReturnTo(searchParams.get("returnTo") ?? undefined);

    closeModal();
    router.replace(returnTo);

    // TODO: Move redirect logic to the login mutation's onSuccess handler.
  }, [isAuthenticated, searchParams, closeModal, router]);

  return (
    <>
      <MainTitle
        fontSize={{ mobile: "28px", tablet: "32px", desktop: "32px" }}
        lineHeight={{ mobile: 1.14, tablet: 1.25, desktop: 1.25 }}
      >
        Sign in
      </MainTitle>

      {/* TODO: Implement login form. */}

      <p>
        Don`&apos;`t have an account?
        <button type="button" onClick={() => openModal("signUp")}>
          Create an account
        </button>
      </p>
    </>
  );
};
