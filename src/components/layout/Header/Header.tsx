import Link from "next/link";

import css from "./Header.module.css";

type HeaderProps = {
  // "dark": white text on top of the dark hero (Home, Category).
  // "light": dark text on a white background (all other pages).
  variant?: "dark" | "light";
};

// TEMPORARY STUB: real Logo, Nav, AuthBar/UserBar come in later tasks.
export default function Header({ variant = "light" }: HeaderProps) {
  return (
    <header className={`${css.header} ${css[variant]}`}>
      <Link href="/" className={css.logo}>
        foodies
      </Link>
      <p className={css.placeholder}>Nav · AuthBar / UserBar</p>
    </header>
  );
}
