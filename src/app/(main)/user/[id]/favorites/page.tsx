import { Suspense } from "react";

import { Loader } from "@/components/layout/Loader";
import { createSeoMetadata } from "@/lib/seo/metadata";
import ProfileRecipeList from "@/components/profile/ProfileRecipeList/ProfileRecipeList";

export const metadata = createSeoMetadata({
  title: "Favorite Recipes",
  description: "View recipes saved to favorites on Foodies.",
});

export default async function FavoritesPage({
  params,
}: PageProps<"/user/[id]/favorites">) {
  const { id } = await params;

  return (
    <Suspense
      fallback={<Loader position="section" label="Loading favorites" />}
    >
      <ProfileRecipeList profileId={id} tab="favorites" />
    </Suspense>
  );
}
