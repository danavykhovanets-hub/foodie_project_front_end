"use client";

import css from "./AuthBar.module.css";

// TODO: Implement Sign in and Sign up buttons with modal integration.
export default function AuthBar() {
  const handleSignIn = () => {
    // TODO: Open SignInModal.
  };

  const handleSignUp = () => {
    // TODO: Open SignUpModal.
  };

  return (
    <div className={css.authBar}>
      {/* TODO: Use the shared Button component when available. */}
      <button type="button" onClick={handleSignIn}>
        Sign in
      </button>

      <button type="button" onClick={handleSignUp}>
        Sign up
      </button>
    </div>
  );
}
