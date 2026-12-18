"use client";

import { Oval } from "react-loader-spinner";

import css from "./Loader.module.css";

type LoaderProps = {
  size?: number;
  position?: "inline" | "section" | "fixed";
  color?: string;
  label?: string;
  className?: string;
};

export const Loader = ({
  size = 72,
  position = "inline",
  color = "#050505",
  label = "Loading",
  className = "",
}: LoaderProps) => (
  <span
    className={[css.loader, css[position], className].filter(Boolean).join(" ")}
    role="status"
    aria-label={label}
  >
    <Oval
      height={size}
      width={size}
      color={color}
      visible
      ariaLabel={label}
      secondaryColor="#bfbebe"
      strokeWidth={2}
      strokeWidthSecondary={2}
    />
  </span>
);
