"use client";

import { useT } from "@/lib/i18n";
import { stockState } from "@/lib/shop-data";
import type { ShopItem } from "@/lib/types";

/** Shows stock only for limited items. Unlimited items show nothing. */
export default function StockBadge({ item, className = "" }: { item: ShopItem; className?: string }) {
  const { t } = useT();
  const s = stockState(item);
  if (s === "unlimited") return null;
  const styles = {
    in_stock: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
    low: "border-amber-400/40 bg-amber-500/15 text-amber-300 animate-pulse",
    sold_out: "border-red-400/30 bg-red-500/15 text-red-300",
  }[s];
  const text = s === "sold_out" ? t("stock.soldOut") : s === "low" ? t("stock.only", { n: item.stock ?? 0 }) : t("stock.left", { n: item.stock ?? 0 });
  return (
    <span className={`badge ${styles} ${className}`} data-testid="stock-badge">
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {text}
    </span>
  );
}
