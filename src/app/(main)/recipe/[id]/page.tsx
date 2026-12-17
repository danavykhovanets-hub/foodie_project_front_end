import PopularRecipes from "@/components/recipes/PopularRecipes/PopularRecipes";

import css from "./page.module.css";

export default async function RecipePage({
  params,
}: PageProps<"/recipe/[id]">) {
  const { id } = await params;

  return (
    <>
      <h1 className={css.title}>Recipe: {id}</h1>
      <PopularRecipes />
    </>
  );
}
