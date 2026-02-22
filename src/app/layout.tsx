import type { Metadata } from "next";
import { Cormorant, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GrainOverlay from "@/components/GrainOverlay";

const cormorant = Cormorant({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "VANTA STUDIO — AI-Powered Creative Agency",
    template: "%s | VANTA STUDIO",
  },
  description:
    "Premium creative AI agency specializing in brand visuals, cinema, fashion campaigns, and music videos. We create what doesn't exist yet.",
  keywords: [
    "AI creative agency",
    "AI brand visuals",
    "AI fashion campaigns",
    "AI filmmaking",
    "creative AI",
    "AI music videos",
    "synthetic media",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased">
        <GrainOverlay />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
