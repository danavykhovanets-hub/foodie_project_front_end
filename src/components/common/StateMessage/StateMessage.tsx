import type { StateMessageProps } from "./types";
import css from "./StateMessage.module.css";

export default function StateMessage({
  role,
  message,
  description,
  illustration,
  action,
  className,
}: StateMessageProps) {
  const wrapperClass = [css.wrapper, className].filter(Boolean).join(" ");

  return (
    <div className={wrapperClass}>
      {illustration}

      <div className={css.content} role={role}>
        <p className={description ? css.title : css.text}>{message}</p>
        {description && <p className={css.text}>{description}</p>}
      </div>

      {action}
    </div>
  );
}
