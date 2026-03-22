import type { Metadata } from "next";
import { Manrope, Rajdhani } from "next/font/google";
import "./globals.css";
import { BackgroundLayer } from "@/components/background-layer";
import { SiteChrome } from "@/components/site-chrome";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Flain Potter | Personal Website",
  description: "A silver-and-black personal website with portfolio, gallery and guestbook.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${rajdhani.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <BackgroundLayer />
        <SiteChrome />
        {children}
      </body>
    </html>
  );
}
