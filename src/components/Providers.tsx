"use client";

import { LangProvider } from "@/lib/i18n";
import { StoreProvider } from "@/lib/store-context";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider>
      <StoreProvider>{children}</StoreProvider>
    </LangProvider>
  );
}
