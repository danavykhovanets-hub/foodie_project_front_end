import Link from "next/link";

import css from "./Logo.module.css";

export default function Logo() {
  return (
    <Link href="/" className={css.logo}>
      foodies
    </Link>
  );
}
