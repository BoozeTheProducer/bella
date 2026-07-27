import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Heroic Husky — $BELLA",
  description:
    "Inspired by the true story of Bella, the husky who protected a six-year-old boy from a charging black bear. A documentary-first community on Solana.",
  openGraph: {
    title: "The Heroic Husky — $BELLA",
    description:
      "Inspired by the true story of Bella. Good dog. Bad day to be a bear.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
