import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Test Preparation",
  description: "Prepare for multiple-choice dentistry exams",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${inter.variable} scheme-light-dark`}>
      <body className="isolate bg-white text-zinc-950 antialiased dark:bg-zinc-950 dark:text-white">
        {children}
      </body>
    </html>
  );
}
