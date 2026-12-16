"use client";

import { useId, useState } from "react";

import { IconButton } from "@/components/buttons/IconButton";
import styles from "./Stepper.module.css";

export interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  // Text after the number: "10 min".
  unit?: string;
  label?: string;
  // Adds a hidden input so the value is sent with a plain <form> / FormData.
  name?: string;
  disabled?: boolean;
  // true paints the error state; a string also shows the message under it.
  error?: boolean | string;
  className?: string;
}

export function Stepper({
  value,
  onChange,
  min = 1,
  max = Number.MAX_SAFE_INTEGER,
  step = 1,
  unit = "min",
  label,
  name,
  disabled = false,
  error,
  className = "",
}: StepperProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const errorId = `${id}-error`;

  // The mockup shows the untouched default ("10 min") in gray and turns it
  // black once the user changes it.
  const [isTouched, setIsTouched] = useState(false);

  const hasError = Boolean(error);
  const errorText = typeof error === "string" && error ? error : null;

  // Buttons lock at the limits.
  const canDecrease = !disabled && value > min;
  const canIncrease = !disabled && value < max;

  const change = (next: number) => {
    const clamped = Math.min(max, Math.max(min, next));
    if (clamped === value) return;
    setIsTouched(true);
    onChange(clamped);
  };

  const unitSuffix = unit ? ` ${unit}` : "";

  const fieldClassName = [
    styles.field,
    !isTouched && styles.pristine,
    hasError && styles.invalid,
    disabled && styles.disabled,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={fieldClassName}>
      {label && (
        <span id={labelId} className={styles.label}>
          {label}
        </span>
      )}

      <div
        role="group"
        className={styles.control}
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={errorText ? errorId : undefined}
      >
        <IconButton
          className={styles.button}
          icon="icon-minus"
          aria-label={`Decrease by ${step}${unitSuffix}`}
          disabled={!canDecrease}
          onClick={() => change(value - step)}
        />

        <output className={styles.value} aria-live="polite">
          {value}
          {unitSuffix}
        </output>

        <IconButton
          className={styles.button}
          icon="icon-plus-24"
          aria-label={`Increase by ${step}${unitSuffix}`}
          disabled={!canIncrease}
          onClick={() => change(value + step)}
        />
      </div>

      {name && <input type="hidden" name={name} value={value} />}

      {errorText && (
        <p id={errorId} className={styles.error}>
          {errorText}
        </p>
      )}
    </div>
  );
}
