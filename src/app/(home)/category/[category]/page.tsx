import { Suspense } from "react";

import { Loader } from "@/components/layout/Loader";
import Recipes from "@/components/recipes/Recipes/Recipes";

export default async function CategoryPage({
  params,
}: PageProps<"/category/[category]">) {
  const { category } = await params;

  return (
    <Suspense fallback={<Loader position="fixed" label="Loading category" />}>
      <Recipes category={category} />
    </Suspense>
  );
}
