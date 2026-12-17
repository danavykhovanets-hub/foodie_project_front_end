"use client";

import {
  useId,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type Ref,
} from "react";

import { IconButton } from "@/components/buttons/IconButton";
import { CharCounter } from "@/components/inputs/CharCounter";
import { assignRef, useFieldText } from "@/components/inputs/useFieldText";
import styles from "./Input.module.css";

export type InputVariant = "outlined" | "underline" | "title";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: Ref<HTMLInputElement>;
  // Caption above the field (Add recipe sections). Sign in / Sign up have none.
  label?: string;
  // outlined: rounded field from Sign in / Sign up;
  // underline: Add recipe fields; title: "THE NAME OF THE RECIPE" in Add recipe.
  variant?: InputVariant;
  // true paints the error state; a string also shows the message under the field.
  error?: boolean | string;
  // "typed/maxLength" counter, always visible when maxLength is set.
  // Pass false for fields that have a limit but no counter in the mockup.
  showCounter?: boolean;
  // Class for the outer wrapper; className goes to the <input>.
  wrapperClassName?: string;
}

export function Input({
  ref,
  label,
  variant = "outlined",
  error,
  type = "text",
  id,
  className = "",
  wrapperClassName = "",
  disabled,
  maxLength,
  showCounter = true,
  value,
  defaultValue,
  onChange,
  "aria-describedby": ariaDescribedBy,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const counterId = `${inputId}-counter`;

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  // Text for the counter; stays correct after form reset / new defaultValue.
  const { fieldRef, text, sync } = useFieldText<HTMLInputElement>(
    value,
    defaultValue,
  );

  const isPassword = type === "password";
  const hasError = Boolean(error);
  const errorText = typeof error === "string" && error ? error : null;
  const withCounter = showCounter && maxLength !== undefined && maxLength > 0;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    sync();
    onChange?.(event);
  };

  const fieldClassName = [
    styles.field,
    styles[variant],
    hasError && styles.invalid,
    disabled && styles.disabled,
    wrapperClassName,
  ]
    .filter(Boolean)
    .join(" ");

  const describedBy =
    [ariaDescribedBy, errorText && errorId, withCounter && counterId]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={fieldClassName}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}

      <div className={styles.control}>
        <input
          id={inputId}
          ref={(node) => {
            fieldRef.current = node;
            assignRef(ref, node);
          }}
          type={isPassword && isPasswordVisible ? "text" : type}
          className={[styles.input, className].filter(Boolean).join(" ")}
          disabled={disabled}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          {...rest}
        />

        {withCounter && (
          <CharCounter
            id={counterId}
            current={text.length}
            max={maxLength}
            invalid={hasError}
            className={styles.counter}
          />
        )}

        {isPassword && (
          <IconButton
            className={styles.toggle}
            // Crossed eye while the password is hidden, as in the mockup.
            icon={isPasswordVisible ? "icon-eye" : "icon-eye-off"}
            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
            aria-pressed={isPasswordVisible}
            aria-controls={inputId}
            width={24}
            height={24}
            padding={2}
            iconWidth={20}
            iconHeight={20}
            disabled={disabled}
            onClick={() => setIsPasswordVisible((visible) => !visible)}
          />
        )}
      </div>

      {errorText && (
        <p id={errorId} className={styles.error}>
          {errorText}
        </p>
      )}
    </div>
  );
}
