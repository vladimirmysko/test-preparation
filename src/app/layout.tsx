import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import { SavedProgressScript } from "./saved-progress-script";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Test Preparation",
  description: "Prepare for multiple-choice dentistry exams",
};

// The page paints under the notch and the home indicator, so anything at the
// edge of the screen has to add the safe area insets itself.
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    // zinc-950
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      // `SavedProgressScript` adds an attribute before React hydrates.
      suppressHydrationWarning
      className={`${inter.variable} [scrollbar-gutter:stable] scheme-light-dark has-[dialog[open]]:overflow-hidden`}
    >
      <body className="isolate bg-white pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] text-zinc-950 antialiased dark:bg-zinc-950 dark:text-white">
        <SavedProgressScript />
        {children}
      </body>
    </html>
  );
}
