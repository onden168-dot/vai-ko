import type { Metadata, Viewport } from "next";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Providers from "@/components/Providers";
import ThemeStyle from "@/components/ThemeStyle";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "VAI KO · Official Shop", template: "%s · VAI KO" },
  description: "Official VAI KO shop: ranks, game passes and outfits for VAI KO VC. Purchases are completed on Roblox.",
  };

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Providers>
          <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
            <div className="animate-glow absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full blur-[120px]" style={{ background: "var(--glow-a)" }} />
            <div className="animate-glow absolute top-1/2 -right-40 h-[420px] w-[420px] rounded-full blur-[120px] [animation-delay:2s]" style={{ background: "var(--glow-b)" }} />
          </div>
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
