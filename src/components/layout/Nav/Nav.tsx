"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import Logo from "@/components/common/Logo/Logo";
import { IconButton } from "@/components/buttons/IconButton";

import css from "./Nav.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  // Private route protection for /recipe/add is handled in a separate task.
  { href: "/recipe/add", label: "Add recipe" },
];

export default function Nav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const openMenu = () => {
    setIsOpen(true);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const handleResize = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, [isOpen]);

  return (
    <>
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

      <IconButton
        icon="icon-menu"
        aria-label="Open navigation menu"
        className={css.burgerButton}
        width={24}
        height={24}
        padding={0}
        iconWidth={24}
        iconHeight={24}
        onClick={openMenu}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
      />

      <div
        id="mobile-menu"
        className={`${css.mobileMenu} ${isOpen ? css.mobileMenuOpen : ""}`}
        inert={!isOpen}
      >
        <div className={css.mobileHeader}>
          <div onClick={closeMenu}>
            <Logo />
          </div>

          <IconButton
            icon="icon-close"
            aria-label="Close navigation menu"
            className={css.closeButton}
            width={24}
            height={24}
            padding={0}
            iconWidth={24}
            iconHeight={24}
            onClick={closeMenu}
          />
        </div>

        <nav className={css.mobileNav} aria-label="Mobile navigation">
          <ul className={css.mobileList}>
            {navLinks.map(({ href, label }) => {
              const isActive = pathname === href;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`${css.link} ${isActive ? css.active : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeMenu}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={css.menuImages} aria-hidden="true">
          <Image
            src="/assets/hero/hero-dish-sm-mob@2x.webp"
            alt=""
            width={77}
            height={70}
            className={css.smallImage}
          />

          <Image
            src="/assets/hero/hero-dish-lg-mob@2x.webp"
            alt=""
            width={190}
            height={172}
            className={css.largeImage}
          />
        </div>
      </div>
    </>
  );
}
