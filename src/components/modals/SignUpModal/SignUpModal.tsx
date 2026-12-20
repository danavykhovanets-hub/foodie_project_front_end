"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { useModalStore, useAuthStore } from "@/store";
import { getSafeReturnTo } from "@/lib/auth/returnTo";
import { normalizeApiError, CurrentUserFetchError } from "@/lib/api/errors";

import { register, getCurrentUser } from "@/services/authService";

import { MainTitle } from "@/components/common/MainTitle";
import { Subtitle } from "@/components/common/Subtitle";
import { SignUpForm } from "@/components/forms/SignUpForm";

import type { SignUpFormValues } from "@/types/auth";

import css from "./SignUpModal.module.css";

export const SIGN_UP_TITLE_ID = "sign-up-modal-title";

export const SignUpModal = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const searchParams = useSearchParams();

  const openModal = useModalStore((state) => state.openModal);
  const closeModal = useModalStore((state) => state.closeModal);

  const { mutateAsync, isPending } = useMutation({
    mutationKey: ["auth", "register"],
    mutationFn: async (values: SignUpFormValues) => {
      const { accessToken } = await register({
        ...values,
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
      });
      useAuthStore.getState().setAccessToken(accessToken);

      let user = null;
      try {
        user = await queryClient.query({
          queryKey: ["currentUser"],
          queryFn: getCurrentUser,
          meta: { requiresAuth: true },
          staleTime: 0,
        });
      } catch (error) {
        throw new CurrentUserFetchError(error, "signUp");
      }

      useAuthStore.getState().setAuth(accessToken, user);
    },
  });

  const handleSubmit = async (values: SignUpFormValues) => {
    try {
      await mutateAsync(values);

      const returnTo = getSafeReturnTo(
        searchParams.get("returnTo") ?? undefined,
      );

      closeModal();
      router.replace(returnTo);
    } catch (error) {
      toast.error(normalizeApiError(error).message);
    }
  };

  return (
    <>
      <div id={SIGN_UP_TITLE_ID}>
        <MainTitle
          fontSize={{ mobile: "28px", tablet: "32px", desktop: "32px" }}
          lineHeight={{ mobile: 1.14, tablet: 1.25, desktop: 1.25 }}
        >
          Sign up
        </MainTitle>
      </div>

      <SignUpForm onSubmit={handleSubmit} isPending={isPending} />

      <Subtitle className={css.subtitleModal}>
        I already have an account?
        <button
          className={css.button}
          type="button"
          disabled={isPending}
          onClick={() => openModal("signIn")}
        >
          Sign in
        </button>
      </Subtitle>
    </>
  );
};
