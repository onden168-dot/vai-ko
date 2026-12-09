export type ItemKind = "rank" | "gamepass" | "ugc";

export type ItemBadge = "" | "Popular" | "Best value" | "New" | "Limited";

/** Something sold on Roblox. The website only links to it; payment happens on Roblox. */
export interface ShopItem {
  id: string;
  kind: ItemKind;
  name: string;
  /** Price in Robux, as set on Roblox. Keep in sync with the real Game Pass / item. */
  robuxPrice: number;
  description: string;
  perks: string[];
  /** Full Roblox URL of the Game Pass or Marketplace item. Empty = "Coming soon". */
  robloxUrl: string;
  badge: ItemBadge;
  /** Accent colour for the item artwork. */
  color: string;
  active: boolean;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ItemInput = Omit<ShopItem, "id" | "createdAt" | "updatedAt">;

export type ThemeName = "royal" | "inferno" | "neon" | "gold";

/** Everything the admin can edit about the shop's look, copy and links. */
export interface ShopSettings {
  shopName: string;
  tagline: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  announcement: string;
  showAnnouncement: boolean;
  theme: ThemeName;
  gameUrl: string;
  groupUrl: string;
  supportText: string;
  footerText: string;
}

export interface ShopData {
  version: 1;
  settings: ShopSettings;
  items: ShopItem[];
}
