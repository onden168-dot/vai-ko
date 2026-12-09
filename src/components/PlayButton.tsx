"use client";

import { useStore } from "@/lib/store-context";
import { isRobloxUrl } from "@/lib/shop-data";

export default function PlayButton({ className = "", label = "Play on Roblox" }: { className?: string; label?: string }) {
  const { settings } = useStore();
  if (!isRobloxUrl(settings.gameUrl)) return null;
  return (
    <a href={settings.gameUrl} target="_blank" rel="noopener noreferrer" className={`btn-primary ${className}`} data-testid="play-button">
      ▶ {label}
    </a>
  );
}
