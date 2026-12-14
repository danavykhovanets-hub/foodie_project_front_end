"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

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
  const [failedAvatar, setFailedAvatar] = useState<string | null>(null);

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

  const avatar = user.avatar?.trim();
  const hasAvatar = Boolean(avatar && avatar !== failedAvatar);

  return (
    <div className={css.userBar} ref={userBarRef}>
      <button
        ref={buttonRef}
        type="button"
        className={css.profileButton}
        onClick={toggleDropdown}
        aria-expanded={isOpen}
        aria-label={`Toggle profile menu for ${user.name}`}
      >
        <span className={css.avatar}>
          {hasAvatar && avatar && (
            <Image
              src={avatar}
              alt=""
              fill
              sizes="(min-width: 768px) 50px, 32px"
              unoptimized
              onError={() => setFailedAvatar(avatar)}
            />
          )}
        </span>

        <span className={css.userInfo}>
          <span className={css.userName}>{user.name}</span>

          <svg
            className={`${css.icon} ${isOpen ? css.iconOpen : ""}`}
            aria-hidden="true"
          >
            <use href="/assets/sprite.svg#icon-chevron-down" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <ul className={css.dropdown}>
          <li>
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
              <svg className={css.icon} aria-hidden="true">
                <use href="/assets/sprite.svg#icon-arrow-up-right-18" />
              </svg>
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}
