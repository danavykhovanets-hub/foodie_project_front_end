"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import css from "./UserBar.module.css";

type UserBarProps = {
  user?: {
    id: string;
    name: string;
    avatar?: string | null;
  };
  onLogout?: () => void;
};

export default function UserBar({ user, onLogout }: UserBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const userBarRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: PointerEvent) => {
      if (
        userBarRef.current &&
        !userBarRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const closeDropdown = () => {
    setIsOpen(false);
  };

  const handleLogout = () => {
    closeDropdown();

    // TODO: Integrate LogOutModal when it becomes available.
    // Only trigger the modal opening; do not implement logout logic here.
    onLogout?.();
  };

  // TODO: Receive authenticated user data from the global auth state
  // through Header when the authentication mechanism becomes available.
  // Do not make separate API requests to fetch user data.
  if (!user) {
    return null;
  }

  return (
    <div className={css.userBar} ref={userBarRef}>
      <button
        ref={buttonRef}
        type="button"
        className={css.profileButton}
        onClick={toggleDropdown}
        aria-expanded={isOpen}
        aria-label="Toggle profile menu"
      >
        <span className={css.avatar}>
          {user.avatar ? (
            <img src={user.avatar} alt="" />
          ) : (
            <span className={css.fallbackAvatar}>
              {user.name.charAt(0).toUpperCase() || "U"}
            </span>
          )}
        </span>

        <span className={css.userInfo}>
          <span className={css.userName}>{user.name}</span>

          <svg
            className={`${css.icon} ${isOpen ? css.iconOpen : ""}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <ul className={css.dropdown}>
          <li>
            {/* Navigate to the authenticated user's profile using their ID. */}
            <Link
              href={`/user/${user.id}`}
              className={css.dropdownItem}
              onClick={closeDropdown}
            >
              Profile
            </Link>
          </li>

          <li>
            <button
              type="button"
              className={css.dropdownItem}
              onClick={handleLogout}
            >
              Log out
              <svg
                className={css.icon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}
