import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";

import css from "./layout.module.css";

// Shared layout for "/" and "/category/[category]".
// In the design both pages start with the same dark Hero block that has the
// Header inside it, and both end with Testimonials.
export default function HomeLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="container">
      <div className={css.hero}>
        <Header variant="dark" />
        {/* TODO: <Hero /> (main title, subtitle, "Add recipe" button) */}
        <p className={css.slot}>Hero</p>
      </div>

      <main className={css.main}>{children}</main>

      {/* TODO: <Testimonials /> */}
      <p className={css.slot}>Testimonials</p>

      <Footer />
    </div>
  );
}
