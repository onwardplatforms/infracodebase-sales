import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "Infracodebase | Enterprise Sales",
  description:
    "AI-native cloud infrastructure for the enterprise. Production-ready, compliant, and built for scale.",
  metadataBase: new URL("https://sales.infracodebase.com"),
  openGraph: {
    title: "Infracodebase | Enterprise Sales",
    description:
      "AI-native cloud infrastructure for the enterprise. Production-ready, compliant, and built for scale.",
    url: "https://sales.infracodebase.com",
    siteName: "Infracodebase",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Infracodebase | Enterprise Sales",
    description:
      "AI-native cloud infrastructure for the enterprise. Production-ready, compliant, and built for scale.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
