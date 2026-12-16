"use client";

import Logo from "@/components/common/Logo/Logo";
import Nav from "@/components/layout/Nav/Nav";
import AuthBar from "@/components/layout/AuthBar/AuthBar";
import UserBar from "@/components/layout/UserBar/UserBar";
import { useAuthStore } from "@/store/authStore";
import css from "./Header.module.css";

type HeaderProps = {
  variant?: "dark" | "light";
};

export default function Header({ variant = "light" }: HeaderProps) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const isLoading = useAuthStore((state) => state.isLoading);

  return (
    <header className={`${css.header} ${css[variant]}`}>
      <Logo />

      {/* Hide authentication controls while an auth operation is in progress. */}
      {!isLoading && (
        <>
          {isAuthenticated && user && <Nav />}

          {isAuthenticated && user ? <UserBar user={user} /> : <AuthBar />}
        </>
      )}
    </header>
  );
}
