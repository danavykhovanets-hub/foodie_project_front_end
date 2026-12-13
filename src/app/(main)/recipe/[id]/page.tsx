export default async function RecipePage({
  params,
}: PageProps<"/recipe/[id]">) {
  const { id } = await params;

  return <h1>Recipe: {id}</h1>;
}
