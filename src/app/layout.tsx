import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import ChatWidget from "@/components/chat/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "AlliedAxis — Web, ecommerce & AI engineering",
  description:
    "Web development, ecommerce, AI integrations, chat and voice experiences, DevOps, and UI/UX—one team from discovery through production.",
  openGraph: {
    title: "AlliedAxis — Web, ecommerce & AI engineering",
    description:
      "Design, build, and ship web products—with integrations and infrastructure you can run in production.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
      <head>
        {/* Webflow CSS served as a static asset so relative image paths resolve correctly */}
        <link rel="stylesheet" href="/css/AlliedAxis.css" />
      </head>
      <body>
        <LenisProvider>{children}</LenisProvider>
        <ChatWidget />
      </body>
    </html>
  );
}
