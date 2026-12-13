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

// TEMPORARY STUB: real Logo, Nav, AuthBar/UserBar come in later tasks.
export default function Header({ variant = "light" }: HeaderProps) {
  // TODO: Get authentication state from the global auth store.
  const isAuthenticated = false;

  return (
    <header className={`${css.header} ${css[variant]}`}>
      <Logo />

      {isAuthenticated && <Nav />}

      {isAuthenticated ? <UserBar /> : <AuthBar />}
    </header>
  );
}
