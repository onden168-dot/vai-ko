import type { Metadata, Viewport } from "next";
import AnimatedBackground from "@/components/AnimatedBackground";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import Providers from "@/components/Providers";
import ThemeStyle from "@/components/ThemeStyle";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "VAI KO · Official Shop", template: "%s · VAI KO" },
  description: "VAI KO Official Shop: ranks, game passes, outfits and special packages for VAI KO VC. Purchases are completed on Roblox.",
};

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="km">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          <AnimatedBackground />
          <MotionProvider />
          <ThemeStyle />
          <AnnouncementBar />
          <Navbar />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
