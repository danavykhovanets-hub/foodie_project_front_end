import Breadcrumbs from "@/components/common/Breadcrumbs/Breadcrumbs";
import { MainTitle } from "@/components/common/MainTitle";
import { Subtitle } from "@/components/common/Subtitle";
import AddRecipeForm from "@/components/AddRecipeForm/AddRecipeForm";
import { createSeoMetadata } from "@/lib/seo/metadata";

import css from "./page.module.css";

export const metadata = createSeoMetadata({
  title: "Add a Recipe",
  description: "Share your favorite recipe with the Foodies community.",
});

export default function AddRecipePage() {
  return (
    <section className={css.page}>
      <div className={css.intro}>
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Add recipe" }]}
        />

        <div className={css.heading}>
          <MainTitle>Add recipe</MainTitle>

          <Subtitle>
            Reveal your culinary art, share your favorite recipe and create
            gastronomic masterpieces with us.
          </Subtitle>
        </div>
      </div>

      <AddRecipeForm />
    </section>
  );
}
