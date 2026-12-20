import { Suspense } from "react";

import ProfileUserList from "@/components/profile/ProfileUserList/ProfileUserList";
import { Loader } from "@/components/layout/Loader";
import { createSeoMetadata } from "@/lib/seo/metadata";

export const metadata = createSeoMetadata({
  title: "Following",
  description: "View the profiles followed on Foodies.",
});

export default async function FollowingPage({
  params,
}: PageProps<"/user/[id]/following">) {
  const { id } = await params;

  return (
    <Suspense
      fallback={<Loader position="section" label="Loading following..." />}
    >
      <ProfileUserList profileId={id} tab="following" />
    </Suspense>
  );
}
