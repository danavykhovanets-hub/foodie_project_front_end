import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import HeroSection from "@/components/HeroSection/HeroSection";
import Testimonials from "@/components/testimonials/Testimonials";

import css from "./layout.module.css";

// Shared layout for "/" and "/category/[category]".
// In the design both pages start with the same dark Hero block that has the
// Header inside it, and both end with Testimonials.
// Only the Hero background stretches across the viewport; its content
// (Header included) stays in the page container.
// The Footer is rendered outside the container for a full-width divider.
export default function HomeLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <div className={css.heroWrapper}>
        <div className={css.hero}>
          <div className={`container ${css.heroContent}`}>
            <Header variant="dark" />
            <HeroSection />
          </div>
        </div>
      </div>
      <div className="container">
        <main className={css.main}>{children}</main>

        <Testimonials />
      </div>
      <Footer />
    </>
  );
}
