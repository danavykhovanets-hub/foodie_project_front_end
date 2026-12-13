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
  const [activeIndex, setActiveIndex] = useState(-1);

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;
  const hasError = Boolean(error);
  const optionId = (index: number) => `${triggerId}-option-${index}`;

  const open = (index = selectedIndex >= 0 ? selectedIndex : 0) => {
    if (disabled || options.length === 0) return;
    setIsOpen(true);
    setActiveIndex(index);
  };

  const close = () => {
    setIsOpen(false);
    setActiveIndex(-1);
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
    if (!isOpen || activeIndex < 0) return;
    const item = listRef.current?.children[activeIndex] as
      HTMLElement | undefined;
    item?.scrollIntoView({ block: "nearest" });
  }, [isOpen, activeIndex]);

  // Typing letters jumps to the first option that starts with them.
  const findByTypeahead = (char: string) => {
    const state = typeahead.current;
    window.clearTimeout(state.timer);
    state.text += char.toLowerCase();
    state.timer = window.setTimeout(() => (state.text = ""), 500);

    const start = activeIndex >= 0 ? activeIndex : selectedIndex;
    const ordered = [
      ...options.slice(start + 1),
      ...options.slice(0, start + 1),
    ];
    const match =
      ordered.find((o) => o.label.toLowerCase().startsWith(state.text)) ??
      ordered.find((o) => o.label.toLowerCase().startsWith(char));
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
      } else if (event.key.length === 1 && /\S/.test(event.key)) {
        const index = findByTypeahead(event.key);
        if (index >= 0) open(index);
      }
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, last));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        break;
      case "Home":
      case "PageUp":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
      case "PageDown":
        event.preventDefault();
        setActiveIndex(last);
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
        // Native <select> behaviour: leaving the field keeps the highlight.
        if (activeIndex >= 0) select(activeIndex);
        else close();
        break;
      default:
        if (event.key.length === 1 && /\S/.test(event.key)) {
          const index = findByTypeahead(event.key);
          if (index >= 0) setActiveIndex(index);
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
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => select(index)}
          >
            {option.label}
          </li>
        ))}
      </ul>

      {name && <input type="hidden" name={name} value={value ?? ""} />}

      {typeof error === "string" && error && (
        <p id={errorId} className={css.errorText} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
