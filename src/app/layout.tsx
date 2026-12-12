import type { Metadata } from "next";

import Providers from "@/lib/providers/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Foodies",
  description: "Find, share and save your favourite recipes",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}