import { Suspense } from "react";

import { Loader } from "@/components/layout/Loader";
import ProfileRecipeList from "@/components/profile/ProfileRecipeList/ProfileRecipeList";

export default async function RecipesPage({
  params,
}: PageProps<"/user/[id]/recipes">) {
  const { id } = await params;

  return (
    <Suspense fallback={<Loader position="section" label="Loading recipes" />}>
      <ProfileRecipeList profileId={id} tab="recipes" />
    </Suspense>
  );
}
