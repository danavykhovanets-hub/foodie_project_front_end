import { Suspense } from "react";

import { Loader } from "@/components/layout/Loader";
import { createSeoMetadata } from "@/lib/seo/metadata";
import ProfileRecipeList from "@/components/profile/ProfileRecipeList/ProfileRecipeList";

export const metadata = createSeoMetadata({
  title: "Profile Recipes",
  description: "View recipes shared on this Foodies profile.",
});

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
