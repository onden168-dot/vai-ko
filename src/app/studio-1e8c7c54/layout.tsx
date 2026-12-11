import type { Metadata } from "next";

// The editor lives at an unlisted address and is never indexed by search engines.
export const metadata: Metadata = {
  title: "Studio",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
