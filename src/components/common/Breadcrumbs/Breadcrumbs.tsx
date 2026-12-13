import BreadcrumbLabel from "./BreadcrumbLabel";
import type { BreadcrumbsProps } from "./types";
import css from "./Breadcrumbs.module.css";

const SEPARATOR = "/";
const DEFAULT_ARIA_LABEL = "Breadcrumb";

export default function Breadcrumbs({
  items,
  "aria-label": ariaLabel = DEFAULT_ARIA_LABEL,
  className,
}: BreadcrumbsProps) {
  if (items.length === 0) return null;

  const lastIndex = items.length - 1;
  const navClass = [css.breadcrumbs, className].filter(Boolean).join(" ");

  return (
    <nav className={navClass} aria-label={ariaLabel}>
      <ol className={css.list}>
        {items.map(({ label, href }, index) => {
          const isCurrent = index === lastIndex;

          return (
            <li key={`${index}-${label}`} className={css.item}>
              {index > 0 && (
                <span className={css.separator} aria-hidden="true">
                  {SEPARATOR}
                </span>
              )}

              <BreadcrumbLabel
                label={label}
                href={href}
                isCurrent={isCurrent}
              />
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
