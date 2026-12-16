import styles from "./CharCounter.module.css";

export interface CharCounterProps {
  current: number;
  max: number;
  invalid?: boolean;
  id?: string;
  className?: string;
}

// "108/1000": the typed count turns black once there is text, the limit stays
// gray; everything turns red in the error state.
export function CharCounter({
  current,
  max,
  invalid = false,
  id,
  className = "",
}: CharCounterProps) {
  const counterClassName = [
    styles.counter,
    invalid && styles.invalid,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span id={id} className={counterClassName}>
      <span className={current > 0 ? styles.count : undefined}>{current}</span>/
      {max}
    </span>
  );
}
