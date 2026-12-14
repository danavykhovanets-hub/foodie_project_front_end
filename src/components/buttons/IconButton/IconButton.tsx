"use client";

import type { ButtonHTMLAttributes } from "react";
import styles from "./IconButton.module.css";

export type IconButtonVariant = "primary" | "secondary" | "muted";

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
  width = 42,
  height = 42,
  padding = 12,
  iconWidth = 18,
  iconHeight = 18,
  disabled = false,
  type = "button",
  className = "",
  style,
  ...rest
}: IconButtonProps) {
  const isDisabled = disabled || variant === "muted";

  // Combine base, variant, and external classes
  const buttonClassName = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      disabled={isDisabled}
      className={buttonClassName}
      style={{
        width: toCssSize(width),
        height: toCssSize(height),
        padding: toCssSize(padding),
        ...style,
      }}
      {...rest}
    >
      <svg
        className={styles.icon}
        width={toCssSize(iconWidth)}
        height={toCssSize(iconHeight)}
        aria-hidden="true"
      >
        <use href={`/assets/sprite.svg#${icon}`} />
      </svg>
    </button>
  );
}
