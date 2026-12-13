export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  "aria-label"?: string;
  className?: string;
};

export type BreadcrumbLabelProps = BreadcrumbItem & {
  isCurrent: boolean;
};
