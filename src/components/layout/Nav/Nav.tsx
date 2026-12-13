"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import css from "./Nav.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/add", label: "Add recipe" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className={css.nav} aria-label="Main navigation">
      <ul className={css.list}>
        {navLinks.map(({ href, label }) => {
          const isActive = pathname === href;

          return (
            <li key={href}>
              <Link
                href={href}
                className={`${css.link} ${isActive ? css.active : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
