"use client";

import {
  useId,
  useLayoutEffect,
  type ChangeEvent,
  type Ref,
  type TextareaHTMLAttributes,
} from "react";

import { CharCounter } from "@/components/inputs/CharCounter";
import { assignRef, useFieldText } from "@/components/inputs/useFieldText";
import styles from "./Textarea.module.css";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  ref?: Ref<HTMLTextAreaElement>;
  label?: string;
  // true paints the error state; a string also shows the message under the field.
  error?: boolean | string;
  // Grow with the text ("Hug" height in the mockup). `rows` stays the minimum.
  autoResize?: boolean;
  wrapperClassName?: string;
}

export function Textarea({
  ref,
  label,
  error,
  autoResize = true,
  rows = 1,
  maxLength,
  id,
  className = "",
  wrapperClassName = "",
  disabled,
  value,
  defaultValue,
  onChange,
  "aria-describedby": ariaDescribedBy,
  ...rest
}: TextareaProps) {
  const autoId = useId();
  const textareaId = id ?? autoId;
  const errorId = `${textareaId}-error`;
  const counterId = `${textareaId}-counter`;

  // Current text (from `value`, or from the DOM when uncontrolled). Stays
  // correct after form reset / new defaultValue.
  const { fieldRef, text, sync } = useFieldText<HTMLTextAreaElement>(
    value,
    defaultValue,
  );

  const hasError = Boolean(error);
  const errorText = typeof error === "string" && error ? error : null;
  const hasLimit = maxLength !== undefined && maxLength > 0;

  // Grow with the text. Runs after React has written the new text to the DOM,
  // for controlled (`value`) and uncontrolled (`text` from sync) fields alike.
  useLayoutEffect(() => {
    const node = fieldRef.current;
    if (!node) return;
    if (!autoResize) {
      node.style.height = "";
      return;
    }
    node.style.height = "auto";
    node.style.height = `${node.scrollHeight}px`;
  }, [autoResize, text, rows, fieldRef]);

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    sync();
    onChange?.(event);
  };

  const fieldClassName = [
    styles.field,
    hasError && styles.invalid,
    disabled && styles.disabled,
    wrapperClassName,
  ]
    .filter(Boolean)
    .join(" ");

  const describedBy =
    [ariaDescribedBy, errorText && errorId, hasLimit && counterId]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={fieldClassName}>
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
        </label>
      )}

      <div className={styles.control}>
        <textarea
          id={textareaId}
          ref={(node) => {
            fieldRef.current = node;
            assignRef(ref, node);
          }}
          rows={rows}
          maxLength={maxLength}
          className={[
            styles.textarea,
            autoResize && styles.autoResize,
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          disabled={disabled}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          {...rest}
        />

        {hasLimit && (
          <CharCounter
            id={counterId}
            current={text.length}
            max={maxLength}
            invalid={hasError}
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
