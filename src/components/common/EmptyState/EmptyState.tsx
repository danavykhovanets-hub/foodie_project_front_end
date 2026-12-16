import StateMessage from "@/components/common/StateMessage/StateMessage";

import type { EmptyStateProps } from "./types";

export default function EmptyState(props: EmptyStateProps) {
  return <StateMessage {...props} role="status" />;
}
