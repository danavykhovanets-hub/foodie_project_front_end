"use client";

import type { ButtonHTMLAttributes, CSSProperties } from "react";
import { Loader } from "@/components/layout/Loader";
import styles from "./IconButton.module.css";

export type IconButtonVariant = "primary" | "secondary" | "muted";

type IconButtonStyles = CSSProperties & {
  [key: `--${string}`]: string | undefined;
};

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "type"
> {
  icon: string;
  "aria-label": string;
  variant?: IconButtonVariant;
  width?: number | string;
  height?: number | string;
  padding?: number | string;
  iconWidth?: number | string;
  iconHeight?: number | string;
  disabled?: boolean;
  isLoading?: boolean;
  type?: "button" | "submit" | "reset";
}

// Converts numeric size values to pixels and preserves string values
function toCssSize(value: number | string): string {
  return typeof value === "number" ? `${value}px` : value;
}

export function IconButton({
  icon,
  "aria-label": ariaLabel,
  variant = "primary",
  width,
  height,
  padding,
  iconWidth,
  iconHeight,
  disabled = false,
  isLoading = false,
  type = "button",
  className = "",
  style,
  ...rest
}: IconButtonProps) {
  const isDisabled = disabled || isLoading || variant === "muted";

  const buttonClassName = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  const customStyles: IconButtonStyles = {
    ...(width !== undefined && { "--button-width": toCssSize(width) }),
    ...(height !== undefined && { "--button-height": toCssSize(height) }),
    ...(padding !== undefined && { "--button-padding": toCssSize(padding) }),
    ...(iconWidth !== undefined && { "--icon-width": toCssSize(iconWidth) }),
    ...(iconHeight !== undefined && { "--icon-height": toCssSize(iconHeight) }),
    ...style,
  };

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      aria-busy={isLoading || undefined}
      disabled={isDisabled}
      className={buttonClassName}
      style={customStyles}
      {...rest}
    >
      {isLoading ? (
        <Loader size={18} color="currentColor" label="Updating" />
      ) : (
        <svg className={styles.icon} aria-hidden="true">
          <use href={`/assets/sprite.svg#${icon}`} />
        </svg>
      )}
    </button>
  );
}
