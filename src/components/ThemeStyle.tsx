"use client";

import { useEffect } from "react";
import { THEMES } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";

/** Applies the admin-selected colour theme as CSS variables. */
export default function ThemeStyle() {
  const { settings } = useStore();
  useEffect(() => {
    const t = THEMES[settings.theme] ?? THEMES.crimson;
    const r = document.documentElement.style;
    r.setProperty("--brand-from", t.from);
    r.setProperty("--brand-via", t.via);
    r.setProperty("--brand-to", t.to);
    r.setProperty("--glow-a", t.glowA);
    r.setProperty("--glow-b", t.glowB);
  }, [settings.theme]);
  useEffect(() => {
    document.title = `${settings.shopName} · ${settings.tagline}`;
  }, [settings.shopName, settings.tagline]);
  return null;
}
