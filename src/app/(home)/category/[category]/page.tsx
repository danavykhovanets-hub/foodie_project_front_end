import { Suspense } from "react";

import Recipes from "@/components/recipes/Recipes/Recipes";

export default async function CategoryPage({
  params,
}: PageProps<"/category/[category]">) {
  const { category } = await params;

  return (
    <Suspense>
      <Recipes category={category} />
    </Suspense>
  );
}
