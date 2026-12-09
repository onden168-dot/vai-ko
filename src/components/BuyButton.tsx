"use client";

import { isRobloxUrl } from "@/lib/shop-data";
import type { ShopItem } from "@/lib/types";

/** Opens the real Game Pass / Marketplace page. Purchase happens on roblox.com. */
export default function BuyButton({ item, className = "", full = false }: { item: ShopItem; className?: string; full?: boolean }) {
  if (!isRobloxUrl(item.robloxUrl)) {
    return (
      <span className={`btn-ghost cursor-not-allowed opacity-60 ${full ? "w-full" : ""} ${className}`} aria-disabled="true" data-testid="coming-soon">
        Coming soon
      </span>
    );
  }
  return (
    <a
      href={item.robloxUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-primary ${full ? "w-full" : ""} ${className}`}
      data-testid="buy-button"
      aria-label={`Buy ${item.name} on Roblox`}
    >
      Buy on Roblox ↗
    </a>
  );
}
