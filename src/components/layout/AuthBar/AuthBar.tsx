"use client";

import { Button } from "@/components/buttons/Button";
import css from "./AuthBar.module.css";

export default function AuthBar() {
  const handleSignIn = () => {
    // TODO: Open SignInModal when available.
  };

  const handleSignUp = () => {
    // TODO: Open SignUpModal when available.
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
