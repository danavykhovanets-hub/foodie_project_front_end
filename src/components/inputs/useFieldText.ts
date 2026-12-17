"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type Ref,
} from "react";

type FieldElement = HTMLInputElement | HTMLTextAreaElement;
type FieldValue = string | number | readonly string[] | undefined;

// Passes the DOM node to a ref from the parent (callback or object ref).
export function assignRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") ref(node);
  else if (ref) ref.current = node;
}

/**
 * Current text of an <input> / <textarea>, for the character counter and the
 * auto-resize.
 *
 * Controlled field (`value` is set): the text comes from `value`.
 * Uncontrolled field: the text is read from the DOM, so it stays correct when
 * it changes without onChange:
 * - `defaultValue` changes after mount (e.g. a restored draft);
 * - the native form is reset (`form.reset()` or a reset button).
 *
 * Call `sync` from onChange; attach `fieldRef` to the element.
 */
export function useFieldText<T extends FieldElement>(
  value: FieldValue,
  defaultValue: FieldValue,
) {
  const fieldRef = useRef<T | null>(null);
  const isControlled = value !== undefined;
  const [innerText, setInnerText] = useState(String(defaultValue ?? ""));

  const sync = useCallback(() => {
    const node = fieldRef.current;
    if (node) setInnerText(node.value);
  }, []);

  // A new defaultValue reaches the DOM value only while the user has not
  // edited the field, so read the DOM instead of trusting the prop.
  useLayoutEffect(() => {
    if (!isControlled) sync();
  }, [isControlled, defaultValue, sync]);

  // The "reset" event fires before the form restores its values, so read them
  // on the next task.
  useEffect(() => {
    const form = fieldRef.current?.form;
    if (isControlled || !form) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const handleReset = () => {
      timer = setTimeout(sync, 0);
    };

    form.addEventListener("reset", handleReset);
    return () => {
      form.removeEventListener("reset", handleReset);
      clearTimeout(timer);
    };
  }, [isControlled, sync]);

  const text = isControlled ? String(value) : innerText;

  return { fieldRef, text, sync };
}
