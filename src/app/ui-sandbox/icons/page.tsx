import { notFound } from "next/navigation";
import IconsSandbox from "./IconsSandbox";

// Block access to the icons sandbox in production
export default function IconsSandboxPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <IconsSandbox />;
}
