"use client";

import {
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type Ref,
  type TextareaHTMLAttributes,
} from "react";

import { CharCounter } from "@/components/inputs/CharCounter";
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

function assignRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") ref(node);
  else if (ref) ref.current = node;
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

  const innerRef = useRef<HTMLTextAreaElement | null>(null);
  // Used only when the field is uncontrolled (no `value`).
  const [innerLength, setInnerLength] = useState(
    String(defaultValue ?? "").length,
  );

  const hasError = Boolean(error);
  const errorText = typeof error === "string" && error ? error : null;
  const hasLimit = maxLength !== undefined && maxLength > 0;
  const length = value !== undefined ? String(value).length : innerLength;

  const resize = useCallback(() => {
    const node = innerRef.current;
    if (!node || !autoResize) return;
    node.style.height = "auto";
    node.style.height = `${node.scrollHeight}px`;
  }, [autoResize]);

  // Re-measure when the text changes from outside (form reset, saved draft).
  useLayoutEffect(resize, [resize, value]);

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setInnerLength(event.target.value.length);
    resize();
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
            innerRef.current = node;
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
            current={length}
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
