"use client";

import Link from "next/link";
import { useRef } from "react";
import { formatRobux } from "@/lib/format";
import { useT } from "@/lib/i18n";
import type { ShopItem } from "@/lib/types";
import BuyButton from "./BuyButton";
import ItemArt from "./ItemArt";
import StockBadge from "./StockBadge";

/** Product card with a 3D tilt and a spotlight that follows the pointer. */
export default function ItemCard({ item, index = 0 }: { item: ShopItem; index?: number }) {
  const ref = useRef<HTMLElement>(null);
  const { t } = useT();

  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
  }
  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }

  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group card tilt-card spotlight reveal flex flex-col p-3 ${item.badge === "Best value" ? "ring-1 ring-amber-300/40" : ""}`}
      style={{ "--delay": `${Math.min(index, 8) * 70}ms`, "--accent": item.color } as React.CSSProperties}
      data-testid="item-card"
    >
      <Link href={`/item?id=${item.id}`} className="tilt-layer block" aria-label={t("home.view", { name: item.name })}>
        <ItemArt kind={item.kind} color={item.color} image={item.image} alt={item.name} badge={item.badge} size="sm" />
      </Link>
      <div className="flex flex-1 flex-col px-1 pt-4 pb-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">{t(`kind.${item.kind}`)}</span>
          <StockBadge item={item} />
        </div>
        <Link href={`/item?id=${item.id}`} className="mt-1 text-lg font-bold text-white transition-colors hover:text-amber-200">{item.name}</Link>
        {item.perks.length > 0 && (
          <ul className="mt-2 space-y-1 text-sm text-zinc-400">
            {item.perks.slice(0, 3).map((p) => (
              <li key={p} className="flex gap-2"><span className="text-emerald-400">✓</span>{p}</li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <p className="text-xl font-black whitespace-nowrap text-white">{formatRobux(item.robuxPrice)}</p>
          <BuyButton item={item} className="!px-4 !py-2" />
        </div>
      </div>
    </article>
  );
}
