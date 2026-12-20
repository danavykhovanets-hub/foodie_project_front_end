import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function SandboxLayout({
  children,
}: LayoutProps<"/ui-sandbox">) {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return children;
}
