export default async function RecipePage({
  params,
}: PageProps<"/recipe/[id]">) {
  const { id } = await params;

  return (
    <main>
      <h1>Recipe: {id}</h1>
    </main>
  );
}
