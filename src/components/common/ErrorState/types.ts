import type { StateMessageProps } from "@/components/common/StateMessage/types";

export type ErrorStateProps = Pick<
  StateMessageProps,
  "message" | "description" | "className"
> & {
  onRetry: () => void;
  isRetrying?: boolean;
};
