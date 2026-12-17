"use client";

import { Button } from "@/components/buttons/Button";
import StateMessage from "@/components/common/StateMessage/StateMessage";

import type { ErrorStateProps } from "./types";

const RETRY_LABEL = "Try again";

export default function ErrorState({
  onRetry,
  isRetrying = false,
  ...props
}: ErrorStateProps) {
  return (
    <StateMessage
      {...props}
      role="alert"
      action={
        <Button
          variant="secondary"
          disabled={isRetrying}
          onClick={() => onRetry()}
        >
          {RETRY_LABEL}
        </Button>
      }
    />
  );
}
