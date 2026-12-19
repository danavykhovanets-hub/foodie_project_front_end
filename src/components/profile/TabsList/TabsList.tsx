"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useAuthStore } from "@/store/authStore";

import css from "./TabsList.module.css";

const ownProfileTabs = [
  { path: "recipes", label: "My recipes" },
  { path: "favorites", label: "My favorites" },
  { path: "followers", label: "Followers" },
  { path: "following", label: "Following" },
];

const publicProfileTabs = [
  { path: "recipes", label: "Recipes" },
  { path: "followers", label: "Followers" },
];

type TabsListProps = {
  userId: string;
};

export default function TabsList({ userId }: TabsListProps) {
  const pathname = usePathname();
  const tabsRef = useRef<HTMLUListElement>(null);

  const currentUserId = useAuthStore((state) => state.user?.id);
  const isOwnProfile = currentUserId === userId;

  const tabs = isOwnProfile ? ownProfileTabs : publicProfileTabs;

  useEffect(() => {
    const tabsList = tabsRef.current;

    if (!tabsList) return;

    const activeTab = tabsList.querySelector('[aria-current="page"]');

    if (!activeTab) return;

    const listRect = tabsList.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();

    if (tabRect.left < listRect.left) {
      tabsList.scrollLeft += tabRect.left - listRect.left;
    } else if (tabRect.right > listRect.right) {
      tabsList.scrollLeft += tabRect.right - listRect.right;
    }
  }, [pathname, isOwnProfile]);

  return (
    <nav aria-label="Profile navigation">
      <ul ref={tabsRef} className={css.tabs}>
        {tabs.map(({ path, label }) => {
          const href = `/user/${userId}/${path}`;
          const isActive = pathname === href;

          return (
            <li key={path}>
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
