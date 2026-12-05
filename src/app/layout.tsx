import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-inter",
  display: "swap",
});

const interDisplay = localFont({
  src: [
    {
      path: "../../public/assets/fonts/inter-display-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/inter-display-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/inter-display-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/inter-display-900.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-inter-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FluxConvert — MediaConverter for Android & Desktop",
    template: "%s | FluxConvert",
  },
  description:
    "The simplest way to download and convert videos, audio, and galleries across Android and Desktop. 1,500+ sites, 100% offline FFmpeg conversion, zero ads.",
  metadataBase: new URL("https://fluxconvert.app"),
  openGraph: {
    title: "FluxConvert — Convert Any File in Seconds",
    description:
      "Download and convert videos, audio, and galleries across Android and Desktop. Powered by yt-dlp and offline FFmpeg.",
    type: "website",
    images: [
      {
        url: "/assets/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "FluxConvert MediaConverter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FluxConvert — Convert Any File in Seconds",
    description:
      "Free, open-source MediaConverter applications for Android and Desktop.",
    images: ["/assets/brand/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#000000] text-white flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
