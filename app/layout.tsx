import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Below the Fold — An underreported news dispatch",
  description:
    "A weekly dispatch of genuinely under-covered news, surfacing what the front pages missed.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-bg text-fg font-sans antialiased">{children}</body>
    </html>
  );
}
