import type { ReactNode } from "react";

export type StateMessageProps = {
  role: "status" | "alert";
  message: string;
  description?: string;
  illustration?: ReactNode;
  action?: ReactNode;
  className?: string;
};
