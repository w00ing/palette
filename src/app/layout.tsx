import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Palette Explorer",
  description: "Compare token palettes and copy CSS vars.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

