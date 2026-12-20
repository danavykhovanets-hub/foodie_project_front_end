import type { Metadata } from "next";
import localFont from "next/font/local";

import Providers from "@/lib/providers/Providers";
import "./globals.css";

import { Modal } from "@/components/modals/Modal";
import ScrollToTopButton from "@/components/layout/ScrollToTopButton/ScrollToTopButton";

// Mulish is a variable font: every weight from the design comes in one file.
const mulish = localFont({
  src: "../../public/fonts/Mulish-Variable.woff2",
  weight: "200 1000",
  style: "normal",
  display: "swap",
  variable: "--font-mulish",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://foodie-project-front-end.vercel.app"),
  applicationName: "Foodies",
  title: {
    default: "Foodies",
    // Pages can set `export const metadata = { title: "Add recipe" }`
    // and the tab will show "Add recipe | Foodies".
    template: "%s | Foodies",
  },
  description: "Find, share and save your favourite recipes",
  openGraph: {
    title: "Foodies",
    description: "Find, share and save your favourite recipes",
    siteName: "Foodies",
    locale: "en_US",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Foodies",
    description: "Find, share and save your favourite recipes",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // `scroll-behavior: smooth` from globals.css would otherwise also apply to
    // the scroll-to-top on navigation, and Next's position check right after
    // it sees the old offset and stops below the Header.
    <html lang="en" className={mulish.variable} data-scroll-behavior="smooth">
      <head>
        <link
          rel="preconnect"
          href="https://foodie-project-back-ends.onrender.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <div id="page-top" tabIndex={-1} style={{ outline: "none" }} />
        <Providers>
          {children}
          <Modal />
        </Providers>
        <ScrollToTopButton />
      </body>
    </html>
  );
}
