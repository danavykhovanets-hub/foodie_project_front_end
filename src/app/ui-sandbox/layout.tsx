import { notFound } from "next/navigation";

export default function SandboxLayout({
  children,
}: LayoutProps<"/ui-sandbox">) {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return children;
}
