export default async function UserPage({ params }: PageProps<"/user/[id]">) {
  const { id } = await params;

  return <h1>User: {id}</h1>;
}
