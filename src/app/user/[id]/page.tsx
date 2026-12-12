export default async function UserPage({ params }: PageProps<"/user/[id]">) {
  const { id } = await params;

  return (
    <main>
      <h1>User: {id}</h1>
    </main>
  );
}
