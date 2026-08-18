import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "PataPesa-AI | Kenya's Trusted Financial Services Platform",
  description:
    "Find, compare, and verify local financial-service professionals and institutions in Kenya. SACCOs, banks, auctioneers, auditors, loan providers, and more.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
