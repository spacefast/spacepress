import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Nav } from "@/components/nav";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: { default: "Field notes", template: "%s | Field notes" },
  description: "Notes",
  openGraph: { images: [{ url: "/og.png", width: 1200, height: 630 }] },
};
export const viewport: Viewport = { themeColor: "#112233" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head><link rel="icon" href="/logo.svg" /></head>
      <body className="antialiased bg-white"><Nav /><main>{children}</main></body>
    </html>
  );
}
