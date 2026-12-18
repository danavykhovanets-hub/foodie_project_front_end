import { IngredientCard } from "@/components/common/IngredientCard";
import type { RecipeIngredient } from "@/types/recipe";
import css from "./RecipeIngredients.module.css";

export default function RecipeIngredients({
  ingredients,
}: {
  ingredients: RecipeIngredient[];
}) {
  return (
    <section className={css.section} aria-labelledby="recipe-ingredients">
      <h2 id="recipe-ingredients" className={css.heading}>
        Ingredients
      </h2>
      <ul className={css.list}>
        {ingredients.map(({ id, name, img, measure }) => (
          <li key={id}>
            <IngredientCard name={name} quantity={measure} image={img} />
          </li>
        ))}
      </ul>
    </section>
  );
}
