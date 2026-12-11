"use client";

import { useT } from "@/lib/i18n";
import { isRobloxUrl } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";

export default function PlayButton({ className = "", label }: { className?: string; label?: string }) {
  const { settings } = useStore();
  const { t } = useT();
  if (!isRobloxUrl(settings.gameUrl)) return null;
  return (
    <a href={settings.gameUrl} target="_blank" rel="noopener noreferrer" className={`btn-primary ${className}`} data-testid="play-button">
      ▶ {label ?? t("nav.play")}
    </a>
  );
}
