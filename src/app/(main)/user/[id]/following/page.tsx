import { Suspense } from "react";

import ProfileUserList from "@/components/profile/ProfileUserList/ProfileUserList";
import { Loader } from "@/components/layout/Loader";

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
