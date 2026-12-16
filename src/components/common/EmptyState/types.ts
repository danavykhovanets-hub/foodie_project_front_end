import type { StateMessageProps } from "@/components/common/StateMessage/types";

export type EmptyStateProps = Pick<
  StateMessageProps,
  "message" | "description" | "illustration" | "className"
>;
