import PopularRecipes from "@/components/recipes/PopularRecipes/PopularRecipes";
import RecipeInfo from "@/components/recipes/RecipeInfo/RecipeInfo";
import { createSeoMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/recipe/[id]">) {
  const { id } = await params;

  return createSeoMetadata({
    title: "Recipe Details",
    description:
      "Discover the ingredients and preparation steps for a recipe on Foodies.",
    canonical: `/recipe/${encodeURIComponent(id)}`,
  });
}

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
