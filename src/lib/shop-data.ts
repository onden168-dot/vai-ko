import type { ItemBadge, ItemKind, ShopData, ShopItem, ThemeName } from "./types";

/**
 * The published shop. This file is what every visitor sees.
 *
 * To change the live shop: edit in Admin → "Publish", copy the generated JSON,
 * and replace DEFAULT_SHOP below (or ask Claude to commit it). Then redeploy.
 */
const t = "2026-12-09T00:00:00.000Z";

function item(
  id: string,
  kind: ItemKind,
  name: string,
  robuxPrice: number,
  color: string,
  perks: string[],
  description: string,
  badge: ItemBadge = "",
  featured = false,
): ShopItem {
  return { id, kind, name, robuxPrice, color, perks, description, badge, featured, robloxUrl: "", active: true, createdAt: t, updatedAt: t };
}

export const DEFAULT_SHOP: ShopData = {
  version: 1,
  settings: {
    shopName: "VAI KO",
    tagline: "Official Shop",
    heroTitle: "Rank up in",
    heroHighlight: "VAI KO VC",
    heroSubtitle:
      "Get VIP ranks, game passes and VAI KO outfits. Every purchase is made safely on Roblox — you never share your password.",
    announcement: "New ranks are coming soon — join the group to get notified!",
    showAnnouncement: true,
    theme: "inferno",
    gameUrl: "",
    groupUrl: "",
    supportText: "Need help with a purchase? Message the VAI KO team in our Roblox group.",
    footerText: "VAI KO",
  },
  items: [
    item("rank-vip", "rank", "VIP Rank", 99, "#22c55e", ["VIP tag above your head", "VIP chat colour", "Access to VIP area"], "Stand out in VAI KO VC with the VIP rank.", "", true),
    item("rank-mvp", "rank", "MVP Rank", 299, "#3b82f6", ["Everything in VIP", "MVP tag and trail", "2× daily rewards"], "For players who want more — MVP rank with extra rewards.", "Popular", true),
    item("rank-legend", "rank", "LEGEND Rank", 799, "#f59e0b", ["Everything in MVP", "Golden LEGEND tag", "Exclusive LEGEND aura", "Priority in events"], "The top rank in VAI KO VC.", "Best value", true),
    item("pass-speed", "gamepass", "2× Speed", 149, "#ef4444", ["Run twice as fast", "Works in every round"], "Move faster around the map."),
    item("pass-cash", "gamepass", "2× Cash", 249, "#a855f7", ["Double cash from every activity"], "Earn twice as much cash in game.", "New"),
    item("ugc-hoodie", "ugc", "VAI KO Red Dragon Hoodie", 75, "#dc2626", ["3D layered clothing", "Fits all avatars"], "The official VAI KO red dragon hoodie for your avatar."),
    item("ugc-pants", "ugc", "VAI KO Pants", 60, "#18181b", ["3D layered clothing", "Matches the hoodie"], "Complete the VAI KO look."),
  ],
};

export const KIND_LABEL: Record<ItemKind, string> = {
  rank: "Rank",
  gamepass: "Game Pass",
  ugc: "Clothing",
};

export const THEMES: Record<ThemeName, { label: string; from: string; via: string; to: string; glowA: string; glowB: string }> = {
  royal: { label: "Royal (purple → red)", from: "#7c3aed", via: "#a855f7", to: "#ef4444", glowA: "rgba(126,34,206,0.28)", glowB: "rgba(220,38,38,0.16)" },
  inferno: { label: "Inferno (red → orange)", from: "#be123c", via: "#ef4444", to: "#f97316", glowA: "rgba(190,18,60,0.28)", glowB: "rgba(249,115,22,0.16)" },
  neon: { label: "Neon (cyan → violet)", from: "#0891b2", via: "#6366f1", to: "#c026d3", glowA: "rgba(8,145,178,0.25)", glowB: "rgba(192,38,211,0.18)" },
  gold: { label: "Gold (amber → rose)", from: "#b45309", via: "#f59e0b", to: "#e11d48", glowA: "rgba(180,83,9,0.25)", glowB: "rgba(225,29,72,0.16)" },
};

export const BADGES: ItemBadge[] = ["", "Popular", "Best value", "New", "Limited"];

/** Only allow links to roblox.com, so the shop can never send buyers to a fake payment page. */
export function isRobloxUrl(url: string): boolean {
  try {
    const u = new URL(url.trim());
    return u.protocol === "https:" && (u.hostname === "roblox.com" || u.hostname.endsWith(".roblox.com"));
  } catch {
    return false;
  }
}
