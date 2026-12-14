import { notFound } from "next/navigation";
import ButtonsSandbox from "./ButtonsSandbox";

// Block access to the buttons sandbox in production
export default function ButtonsSandboxPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <ButtonsSandbox />;
}
