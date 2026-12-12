export default async function CategoryPage({
  params,
}: PageProps<"/category/[category]">) {
  const { category } = await params;

  return (
    <main>
      <h1>Category: {category}</h1>
    </main>
  );
}
