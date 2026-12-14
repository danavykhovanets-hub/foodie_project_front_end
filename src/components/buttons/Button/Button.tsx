"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "muted";

export interface ButtonProps extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "children" | "type"
> {
    children: ReactNode;
    variant?: ButtonVariant;
    width?: string | number;
    grayBordered?: boolean;
    darkGrayBordered?: boolean;
    fullWidth?: boolean;
    disabled?: boolean;
    type?: "button" | "submit" | "reset";
}

function toCssSize(value: string | number): string {
    return typeof value === "number" ? `${value}px` : value;
}

export function Button({
    children,
    variant = "primary",
    width = "auto",
    grayBordered = false,
    darkGrayBordered = false,
    fullWidth = false,
    disabled = false,
    type = "button",
    className = "",
    style,
    ...rest
}: ButtonProps) {
    const hasCustomSurface = grayBordered || darkGrayBordered;

    const combinedClassName = [
        styles.button,
        !hasCustomSurface && styles[variant],
        grayBordered && styles.grayBordered,
        darkGrayBordered && styles.darkGrayBordered,
        fullWidth && styles.fullWidth,
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const resolvedWidth = fullWidth ? "100%" : toCssSize(width);

    return (
        <button
            type={type}
            disabled={disabled}
            className={combinedClassName}
            style={{ width: resolvedWidth, ...style }}
            {...rest}
        >
            <span className={styles.label}>{children}</span>
        </button>
    );
}
