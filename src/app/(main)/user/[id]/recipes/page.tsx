import { Suspense } from "react";

import ProfileRecipeList from "@/components/profile/ProfileRecipeList/ProfileRecipeList";

export default async function RecipesPage({
  params,
}: PageProps<"/user/[id]/recipes">) {
  const { id } = await params;

  return (
    <Suspense fallback={<p role="status">Loading…</p>}>
      <ProfileRecipeList profileId={id} tab="recipes" />
    </Suspense>
  );
}
