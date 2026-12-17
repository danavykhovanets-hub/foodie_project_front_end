"use client";

import { useEffect, useId, useState } from "react";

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

const DEFAULT_MIN = 1;
const DEFAULT_STEP = 1;

/**
 * Makes min / max / step / value safe to use:
 * - step must be a finite number > 0, otherwise 1;
 * - min must be a number, otherwise 1; max must be a number >= min,
 *   otherwise the range collapses to min;
 * - value that is not a finite number counts as min.
 * Returns the problems found, to warn about them in development.
 */
export function normalizeStepperProps(
  value: number,
  min: number,
  max: number,
  step: number,
) {
  const problems: string[] = [];

  let safeStep = step;
  if (!Number.isFinite(step) || step <= 0) {
    problems.push(`step must be a finite number > 0 (got ${step}), using 1`);
    safeStep = DEFAULT_STEP;
  }

  let safeMin = min;
  if (Number.isNaN(min)) {
    problems.push(`min is NaN, using ${DEFAULT_MIN}`);
    safeMin = DEFAULT_MIN;
  }

  let safeMax = max;
  if (Number.isNaN(max) || max < safeMin) {
    problems.push(`max (${max}) must be >= min (${safeMin}), using min`);
    safeMax = safeMin;
  }

  const safeValue = Number.isFinite(value) ? value : safeMin;
  if (safeValue !== value) {
    problems.push(`value must be a finite number (got ${value}), using min`);
  }

  return {
    value: safeValue,
    min: safeMin,
    max: safeMax,
    step: safeStep,
    problems,
  };
}

export function Stepper({
  value: rawValue,
  onChange,
  min: rawMin = DEFAULT_MIN,
  max: rawMax = Number.MAX_SAFE_INTEGER,
  step: rawStep = DEFAULT_STEP,
  unit = "min",
  label,
  name,
  disabled = false,
  error,
  className = "",
}: StepperProps) {
  const { value, min, max, step, problems } = normalizeStepperProps(
    rawValue,
    rawMin,
    rawMax,
    rawStep,
  );

  // Invalid props are a bug in the parent: say so in development.
  const problemsKey = problems.join("; ");
  useEffect(() => {
    if (problemsKey && process.env.NODE_ENV !== "production") {
      console.warn(`Stepper: ${problemsKey}`);
    }
  }, [problemsKey]);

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

      {/* Disabled like a native control: not sent with the form. */}
      {name && (
        <input type="hidden" name={name} value={value} disabled={disabled} />
      )}

      {errorText && (
        <p id={errorId} className={styles.error}>
          {errorText}
        </p>
      )}
    </div>
  );
}
