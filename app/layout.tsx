import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AlphaSet — Set your alpha. Let the quants do the rest.",
    template: "%s | AlphaSet",
  },
  description:
    "Automated quant trading strategies for individual investors. Non-custodial, institutional-grade alphas. Start from $500.",
  keywords: ["quant trading", "automated trading", "alpha", "crypto bot", "trading strategy"],
  openGraph: {
    siteName: "AlphaSet",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-[100dvh] bg-bg text-text-primary font-mono">
        {children}
      </body>
    </html>
  );
}
