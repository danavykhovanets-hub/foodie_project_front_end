import Logo from "@/components/common/Logo/Logo";
import Nav from "@/components/layout/Nav/Nav";
import AuthBar from "@/components/layout/AuthBar/AuthBar";
import UserBar from "@/components/layout/UserBar/UserBar";
import css from "./Header.module.css";

type HeaderProps = {
  variant?: "dark" | "light";
};

type HeaderUser = {
  id: string;
  name: string;
  avatar: string | null;
};

export default function Header({ variant = "light" }: HeaderProps) {
  // TODO: Get authentication state and current user data
  // from the global auth store when it becomes available.
  // Do not make separate API requests to fetch user data.
  const isAuthenticated: boolean = false;
  const user = null as HeaderUser | null;

  return (
    <header className={`${css.header} ${css[variant]}`}>
      <Logo />

      {isAuthenticated && <Nav />}

      {isAuthenticated && user ? <UserBar user={user} /> : <AuthBar />}
    </header>
  );
}
