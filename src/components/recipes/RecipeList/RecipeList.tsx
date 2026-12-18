import RecipeCard from "@/components/common/RecipeCard/RecipeCard";

import type { RecipePreview } from "@/types/recipe";

import css from "./RecipeList.module.css";

type RecipeListProps = {
  recipes: RecipePreview[];
};

export default function RecipeList({ recipes }: RecipeListProps) {
  return (
    <ul className={css.list}>
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <RecipeCard recipe={recipe} />
        </li>
      ))}
    </ul>
  );
}
