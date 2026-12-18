import { Suspense } from "react";

import ProfileRecipeList from "@/components/profile/ProfileRecipeList/ProfileRecipeList";

export default async function FavoritesPage({
  params,
}: PageProps<"/user/[id]/favorites">) {
  const { id } = await params;

  return (
    <Suspense fallback={<p role="status">Loading…</p>}>
      <ProfileRecipeList profileId={id} tab="favorites" />
    </Suspense>
  );
}
