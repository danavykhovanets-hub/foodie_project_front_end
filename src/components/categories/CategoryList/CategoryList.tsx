"use client";

import { useEffect, useRef, useState } from "react";
import { useMedia } from "react-use";

import CategoryCard from "@/components/categories/CategoryCard";

import type { Category } from "@/types/recipe";

import css from "./CategoryList.module.css";

const MOBILE_VISIBLE = 8;
const TABLET_VISIBLE = 11;

type CategoryListProps = {
  categories: Category[];
};

export default function CategoryList({ categories }: CategoryListProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [expandedAt, setExpandedAt] = useState<number | null>(null);
  const visibleCount = useMedia("(min-width: 768px)")
    ? TABLET_VISIBLE
    : MOBILE_VISIBLE;

  const hasHidden = expandedAt === null && categories.length > visibleCount;
  const shown = hasHidden ? categories.slice(0, visibleCount) : categories;

  // The button disappears on click, so move focus to the first revealed card.
  useEffect(() => {
    if (expandedAt === null) return;
    listRef.current?.children[expandedAt]?.querySelector("a")?.focus();
  }, [expandedAt]);

  return (
    <ul ref={listRef} className={css.list}>
      {shown.map((category) => (
        <li key={category.id} className={css.item}>
          <CategoryCard category={category} />
        </li>
      ))}
      {hasHidden && (
        <li className={css.item}>
          <button
            type="button"
            className={css.all}
            onClick={() => setExpandedAt(visibleCount)}
          >
            All categories
          </button>
        </li>
      )}
    </ul>
  );
}
