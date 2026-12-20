import { MainTitle } from "@/components/common/MainTitle";
import { Subtitle } from "@/components/common/Subtitle";
import EditRecipe from "@/components/recipes/EditRecipe/EditRecipe";
import EditRecipeBreadcrumbs from "@/components/recipes/EditRecipe/EditRecipeBreadcrumbs";
import { createSeoMetadata } from "@/lib/seo/metadata";

import css from "../../add/page.module.css";

export const metadata = createSeoMetadata({
  title: "Edit Recipe",
  description: "Update and save your recipe on Foodies.",
});

export default async function EditRecipePage({
  params,
}: PageProps<"/recipe/[id]/edit">) {
  const { id } = await params;

  return (
    <section className={css.page}>
      <div className={css.intro}>
        <EditRecipeBreadcrumbs />

        <div className={css.heading}>
          <MainTitle>Edit recipe</MainTitle>

          <Subtitle>Update your recipe and save the changes.</Subtitle>
        </div>
      </div>

      <EditRecipe id={id} />
    </section>
  );
}
