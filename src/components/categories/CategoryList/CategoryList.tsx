import Link from "next/link";

import CategoryCard from "@/components/categories/CategoryCard";

import type { Category } from "@/types/recipe";

import css from "./CategoryList.module.css";

type CategoryListProps = {
  categories: Category[];
};

export default function CategoryList({ categories }: CategoryListProps) {
  return (
    <ul className={css.list}>
      {categories.map((category) => (
        <li key={category.id} className={css.item}>
          <CategoryCard category={category} />
        </li>
      ))}
      <li className={css.item}>
        <Link href="/category/all#recipes" className={css.all}>
          All categories
        </Link>
      </li>
    </ul>
  );
}
