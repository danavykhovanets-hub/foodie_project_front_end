export default async function CategoryPage({
  params,
}: PageProps<"/category/[category]">) {
  const { category } = await params;

  return <h2>Category: {category}</h2>;
}
