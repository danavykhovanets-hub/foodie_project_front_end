import Link from "next/link";

import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import { createSeoMetadata } from "@/lib/seo/metadata";

import css from "./not-found.module.css";

export const metadata = createSeoMetadata({
  title: "Page not found",
  description: "The page you requested could not be found on Foodies.",
  robots: {
    index: false,
    follow: false,
  },
});

// Global 404 for every unknown route (and for notFound() calls).
// There is no separate mockup, so it follows the Hero block of Main/Category:
// dark rounded block with the dark Header inside, big uppercase title,
// short text and an outlined pill button. The URL is left as is: the user
// goes back to Home only by clicking the button.
// As on Main / Category, only the dark background and the Footer divider
// stretch across the viewport; the content stays in the page container.
export default function NotFound() {
  return (
    <>
      <div className={css.heroWrapper}>
        <div className={css.hero}>
          <div className={`container ${css.heroContent}`}>
            <Header variant="dark" />

            <main className={css.content} aria-labelledby="not-found-title">
              <p className={css.code} aria-hidden="true">
                404
              </p>
              <h1 id="not-found-title" className={css.title}>
                Page not found
              </h1>
              <p className={css.text}>
                Sorry, the page you are looking for doesn&apos;t exist or has
                been moved. Let&apos;s get you back to delicious recipes.
              </p>
              <Link href="/" className={css.button}>
                Back to home
              </Link>
            </main>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
