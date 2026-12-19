import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import HeroSection from "@/components/HeroSection/HeroSection";
import Testimonials from "@/components/testimonials/Testimonials";

import css from "./layout.module.css";

// Shared layout for "/" and "/category/[category]".
// In the design both pages start with the same dark Hero block that has the
// Header inside it, and both end with Testimonials.
// The Hero is rendered outside the page container so it can stretch
// across the full viewport width.
// The Footer is also rendered outside the container for a full-width divider.
export default function HomeLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <div className={css.heroWrapper}>
        <div className={css.hero}>
          <Header variant="dark" />
          <HeroSection />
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
