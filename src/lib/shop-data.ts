import type { ItemBadge, ItemKind, ShopData, ThemeName } from "./types";

/**
 * The published shop. This file is what every visitor sees.
 *
 * To change the live shop: edit in Admin → "Publish", copy the generated JSON,
 * and replace DEFAULT_SHOP below (or ask Claude to commit it). Then redeploy.
 */
export const DEFAULT_SHOP: ShopData = {
  version: 1,
  settings: {
    shopName: "VAI KO",
    tagline: "Official Shop",
    heroTitle: "Welcome to",
    heroHighlight: "VAI KO",
    heroSubtitle: "Premium items for VAI KO VC. Every purchase is made safely on Roblox — you never share your password.",
    announcement: "New items are coming soon!",
    showAnnouncement: true,
    theme: "vaiko",
    gameUrl: "",
    groupUrl: "",
    supportText: "Need help with a purchase? Message the VAI KO team in our Roblox group.",
    footerText: "VAI KO",
    heroTitleKm: "សូមស្វាគមន៍មកកាន់",
    heroSubtitleKm: "ទំនិញពិសេសសម្រាប់ VAI KO VC។ រាល់ការទិញធ្វើឡើងដោយសុវត្ថិភាពនៅលើ Roblox — អ្នកមិនចាំបាច់ប្រាប់ពាក្យសម្ងាត់ទេ។",
    announcementKm: "ទំនិញថ្មីៗនឹងមកដល់ឆាប់ៗនេះ!",
    supportTextKm: "ត្រូវការជំនួយពីការទិញ? សូមផ្ញើសារទៅក្រុម VAI KO នៅក្នុង Roblox group របស់យើង។",
  },
  items: [],
};

export const KIND_LABEL: Record<ItemKind, string> = {
  rank: "Rank",
  gamepass: "Game Pass",
  ugc: "Clothing",
  bundle: "Package",
  other: "Item",
};

export const THEMES: Record<ThemeName, { label: string; from: string; via: string; to: string; glowA: string; glowB: string }> = {
  vaiko: { label: "VAI KO (black · red · gold)", from: "#991b1b", via: "#dc2626", to: "#f59e0b", glowA: "rgba(220,38,38,0.30)", glowB: "rgba(245,158,11,0.16)" },
  crimson: { label: "Crimson (deep red)", from: "#7f1d1d", via: "#dc2626", to: "#f43f5e", glowA: "rgba(185,28,28,0.32)", glowB: "rgba(244,63,94,0.18)" },
  royal: { label: "Royal (purple → red)", from: "#7c3aed", via: "#a855f7", to: "#ef4444", glowA: "rgba(126,34,206,0.28)", glowB: "rgba(220,38,38,0.16)" },
  inferno: { label: "Inferno (red → orange)", from: "#be123c", via: "#ef4444", to: "#f97316", glowA: "rgba(190,18,60,0.28)", glowB: "rgba(249,115,22,0.16)" },
  neon: { label: "Neon (cyan → violet)", from: "#0891b2", via: "#6366f1", to: "#c026d3", glowA: "rgba(8,145,178,0.25)", glowB: "rgba(192,38,211,0.18)" },
  gold: { label: "Gold (amber → rose)", from: "#b45309", via: "#f59e0b", to: "#e11d48", glowA: "rgba(180,83,9,0.25)", glowB: "rgba(225,29,72,0.16)" },
};

export const LOW_STOCK = 5;

export type StockState = "unlimited" | "in_stock" | "low" | "sold_out";

export function stockState(item: { stock: number | null }): StockState {
  if (item.stock === null) return "unlimited";
  if (item.stock <= 0) return "sold_out";
  if (item.stock <= LOW_STOCK) return "low";
  return "in_stock";
}

export const BADGES: ItemBadge[] = ["", "Popular", "Best value", "New", "Limited"];

/** Pictures: uploaded data URLs (png/jpeg/webp) or https links. */
export function isSafeImage(src: string | undefined): src is string {
  if (!src) return false;
  return /^data:image\/(png|jpe?g|webp|gif);base64,/.test(src) || /^https:\/\//.test(src);
}

/** Only allow links to roblox.com, so the shop can never send buyers to a fake payment page. */
export function isRobloxUrl(url: string): boolean {
  try {
    const u = new URL(url.trim());
    return u.protocol === "https:" && (u.hostname === "roblox.com" || u.hostname.endsWith(".roblox.com"));
  } catch {
    return false;
  }
}
