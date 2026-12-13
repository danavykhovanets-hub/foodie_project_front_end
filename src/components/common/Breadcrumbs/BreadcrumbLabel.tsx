import Link from "next/link";

import type { BreadcrumbLabelProps } from "./types";
import css from "./Breadcrumbs.module.css";

export default function BreadcrumbLabel({
  label,
  href,
  isCurrent,
}: BreadcrumbLabelProps) {
  if (isCurrent) {
    return (
      <span className={css.current} title={label} aria-current="page">
        {label}
      </span>
    );
  }

  if (!href) return <span>{label}</span>;

  return (
    <Link className={css.link} href={href}>
      {label}
    </Link>
  );
}
