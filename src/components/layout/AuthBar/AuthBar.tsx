"use client";

import { Button } from "@/components/buttons/Button";
import { useModalStore } from "@/store/modalStore";
import css from "./AuthBar.module.css";

export default function AuthBar() {
  const openModal = useModalStore((state) => state.openModal);

  const handleSignIn = () => {
    openModal("signIn");
  };

  const handleSignUp = () => {
    openModal("signUp");
  };

  return (
    <div className={css.authBar}>
      <Button
        variant="primary"
        className={`${css.authButton} ${css.signIn}`}
        onClick={handleSignIn}
      >
        Sign in
      </Button>

      <Button
        variant="primary"
        className={`${css.authButton} ${css.signUp}`}
        onClick={handleSignUp}
      >
        Sign up
      </Button>
    </div>
  );
}
