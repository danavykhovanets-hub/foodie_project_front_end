import Link from "next/link";

import css from "./Footer.module.css";

// TEMPORARY STUB: real Logo, NetworkLinks come in later tasks.
export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.top}>
        <Link href="/" className={css.logo}>
          foodies
        </Link>
        <p className={css.placeholder}>NetworkLinks</p>
      </div>
      <p className={css.copyright}>@2024, Foodies. All rights reserved</p>
    </footer>
  );
}
