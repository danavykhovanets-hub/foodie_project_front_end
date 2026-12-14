import Logo from "@/components/common/Logo/Logo";
import Nav from "@/components/layout/Nav/Nav";
import AuthBar from "@/components/layout/AuthBar/AuthBar";
import UserBar from "@/components/layout/UserBar/UserBar";

import css from "./Header.module.css";

type HeaderProps = {
  // "dark": white text on top of the dark hero (Home, Category).
  // "light": dark text on a white background (all other pages).
  variant?: "dark" | "light";
};

export default function Header({ variant = "light" }: HeaderProps) {
  // TODO: Get authentication state and current user data
  // from the global auth store when it becomes available.
  // Do not make separate API requests to fetch user data.

  // Temporary data for testing Header.
  const isAuthenticated = false;

  const user = {
    id: "1",
    name: "Victoria",
    avatar: null,
  };

  return (
    <header className={`${css.header} ${css[variant]}`}>
      <Logo />

      {isAuthenticated && <Nav />}

      {isAuthenticated ? <UserBar user={user} /> : <AuthBar />}
    </header>
  );
}
