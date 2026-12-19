import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";

import css from "./layout.module.css";

// Shared layout for the recipe, add-recipe and user pages:
// light Header on a white background, then the page, then Footer.
// The Footer is rendered outside the container for a full-width divider.
export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <div className="container">
        <Header variant="light" />
        <main className={css.main}>{children}</main>
      </div>
      <Footer />
    </>
  );
}
