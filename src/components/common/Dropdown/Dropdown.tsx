"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

import css from "./Dropdown.module.css";

export type DropdownOption = {
  value: string;
  label: string;
};

type DropdownProps = {
  options: DropdownOption[];
  // Selected option value; null/empty string shows the placeholder.
  value: string | null;
  onChange: (value: string, option: DropdownOption) => void;
  placeholder?: string;
  disabled?: boolean;
  // true marks the field invalid; a string is also shown under the field.
  error?: boolean | string;
  // Sent with a native <form> submit through a hidden input.
  name?: string;
  id?: string;
  // Accessible name when there is no <label htmlFor={id}>.
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
  onBlur?: () => void;
};

// Select-only combobox (WAI-ARIA APG pattern): the button keeps focus,
// the highlighted option is announced through aria-activedescendant.
export default function Dropdown({
  options,
  value,
  onChange,
  placeholder = "Select",
  disabled = false,
  error,
  name,
  id,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  className,
  onBlur,
}: DropdownProps) {
  const autoId = useId();
  const triggerId = id ?? `dropdown-${autoId}`;
  const listId = `${triggerId}-list`;
  const errorId = `${triggerId}-error`;

  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeahead = useRef({ text: "", timer: 0 });

  const [isOpen, setIsOpen] = useState(false);
  // The highlighted option is tracked by value, not by index, so it stays
  // correct when `options` changes while the list is open (e.g. loaded
  // from the API): a removed option simply stops being highlighted.
  const [activeValue, setActiveValue] = useState<string | null>(null);

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;
  const activeIndex = isOpen
    ? options.findIndex((o) => o.value === activeValue)
    : -1;
  const hasError = Boolean(error);
  const optionId = (index: number) => `${triggerId}-option-${index}`;

  // Close the list when the field becomes disabled or runs out of options.
  // Updating state during render (instead of in an effect) is the pattern
  // React recommends for state that depends on props.
  if (isOpen && (disabled || options.length === 0)) {
    setIsOpen(false);
    setActiveValue(null);
  }

  const highlight = (index: number) => {
    const option = options[index];
    if (option) setActiveValue(option.value);
  };

  const open = (index = selectedIndex >= 0 ? selectedIndex : 0) => {
    if (disabled || options.length === 0) return;
    setIsOpen(true);
    highlight(index);
  };

  const close = () => {
    setIsOpen(false);
    setActiveValue(null);
  };

  const select = (index: number) => {
    const option = options[index];
    if (option) onChange(option.value, option);
    close();
  };

  // Close when clicking anywhere outside the component.
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  // Keep the highlighted option visible in a scrollable list.
  useEffect(() => {
    if (activeIndex < 0) return;
    const item = listRef.current?.children[activeIndex] as
      HTMLElement | undefined;
    item?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  // Clear the pending typeahead reset when the component unmounts.
  useEffect(() => {
    const state = typeahead.current;
    return () => window.clearTimeout(state.timer);
  }, []);

  // A printable character typed without Ctrl/Cmd/Alt (so shortcuts like
  // Ctrl+C are not treated as a search).
  const isTypeaheadKey = (event: KeyboardEvent) =>
    event.key.length === 1 &&
    /\S/.test(event.key) &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey;

  // Typing jumps to the next option whose label starts with the typed text.
  // Pressing the same letter again ("d", "d", ...) cycles through the
  // options starting with it, like a native <select>.
  const findByTypeahead = (char: string) => {
    const state = typeahead.current;
    window.clearTimeout(state.timer);
    state.text += char.toLowerCase();
    state.timer = window.setTimeout(() => (state.text = ""), 500);

    const repeated = [...state.text].every((c) => c === state.text[0]);
    const search = repeated ? state.text[0] : state.text;

    // Cycling starts after the current option; a longer word may still
    // match the current one.
    const current = activeIndex >= 0 ? activeIndex : selectedIndex;
    const start = repeated ? current + 1 : Math.max(current, 0);
    const ordered = [...options.slice(start), ...options.slice(0, start)];
    const match = ordered.find((o) => o.label.toLowerCase().startsWith(search));
    return match ? options.indexOf(match) : -1;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const last = options.length - 1;

    if (!isOpen) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        open();
      } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        open(event.key === "Home" ? 0 : last);
      } else if (isTypeaheadKey(event)) {
        const index = findByTypeahead(event.key);
        if (index >= 0) open(index);
      }
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        highlight(Math.min(activeIndex + 1, last));
        break;
      case "ArrowUp":
        event.preventDefault();
        highlight(Math.max(activeIndex - 1, 0));
        break;
      case "Home":
      case "PageUp":
        event.preventDefault();
        highlight(0);
        break;
      case "End":
      case "PageDown":
        event.preventDefault();
        highlight(last);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        select(activeIndex);
        break;
      case "Escape":
        event.preventDefault();
        close();
        break;
      case "Tab":
        // Leaving the field only closes the list: the value changes only on
        // an explicit choice (Enter, Space or click). Focus moves as usual.
        close();
        break;
      default:
        if (isTypeaheadKey(event)) {
          const index = findByTypeahead(event.key);
          if (index >= 0) highlight(index);
        }
    }
  };

  const rootClass = [
    css.dropdown,
    isOpen && css.open,
    hasError && css.error,
    disabled && css.disabled,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={rootRef} className={rootClass}>
      <button
        id={triggerId}
        type="button"
        role="combobox"
        className={css.trigger}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-activedescendant={
          isOpen && activeIndex >= 0 ? optionId(activeIndex) : undefined
        }
        aria-invalid={hasError || undefined}
        aria-describedby={typeof error === "string" ? errorId : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={handleKeyDown}
        onBlur={onBlur}
      >
        <span className={selected ? css.value : css.placeholder}>
          {selected ? selected.label : placeholder}
        </span>
        <svg
          className={css.icon}
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4.5 6.75 9 11.25l4.5-4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        className={css.list}
        hidden={!isOpen}
        tabIndex={-1}
        aria-labelledby={ariaLabelledBy}
        aria-label={ariaLabelledBy ? undefined : (ariaLabel ?? placeholder)}
      >
        {options.map((option, index) => (
          <li
            key={option.value}
            id={optionId(index)}
            role="option"
            aria-selected={index === selectedIndex}
            className={[
              css.option,
              index === activeIndex && css.active,
              index === selectedIndex && css.selected,
            ]
              .filter(Boolean)
              .join(" ")}
            // Keep focus on the button so the list does not close on blur.
            onMouseDown={(event) => event.preventDefault()}
            onMouseEnter={() => highlight(index)}
            onClick={() => select(index)}
          >
            {option.label}
          </li>
        ))}
      </ul>

      {/* Disabled fields are left out of native form data, like <select>. */}
      {name && (
        <input
          type="hidden"
          name={name}
          value={value ?? ""}
          disabled={disabled}
        />
      )}

      {typeof error === "string" && error && (
        <p id={errorId} className={css.errorText} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
