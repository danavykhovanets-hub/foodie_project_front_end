import { redirect } from "next/navigation";

export default async function UserPage({ params }: PageProps<"/user/[id]">) {
  const { id } = await params;

  redirect(`/user/${id}/recipes`);
}
