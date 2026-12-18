import PopularRecipes from "@/components/recipes/PopularRecipes/PopularRecipes";
import RecipeInfo from "@/components/recipes/RecipeInfo/RecipeInfo";

export default async function RecipePage({
  params,
}: PageProps<"/recipe/[id]">) {
  const { id } = await params;

  return (
    <>
      <RecipeInfo id={id} />
      <PopularRecipes />
    </>
  );
}
