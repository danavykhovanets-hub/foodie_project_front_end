import { Suspense } from "react";

import ProfileUserList from "@/components/profile/ProfileUserList/ProfileUserList";
import { Loader } from "@/components/layout/Loader";

export default async function FollowersPage({
  params,
}: PageProps<"/user/[id]/followers">) {
  const { id } = await params;

  return (
    <Suspense
      fallback={<Loader position="section" label="Loading followers..." />}
    >
      <ProfileUserList profileId={id} tab="followers" />
    </Suspense>
  );
}
