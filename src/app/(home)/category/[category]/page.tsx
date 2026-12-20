import { Suspense } from "react";

import { Loader } from "@/components/layout/Loader";
import Recipes from "@/components/recipes/Recipes/Recipes";
import { createSeoMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/category/[category]">) {
  const { category } = await params;

  return createSeoMetadata({
    title: "Recipes by Category",
    description:
      "Browse recipes in this category on Foodies and find inspiration for your next meal.",
    canonical: `/category/${encodeURIComponent(category)}`,
  });
}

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
