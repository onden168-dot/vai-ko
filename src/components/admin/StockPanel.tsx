"use client";

import { useState } from "react";
import { formatRobux } from "@/lib/format";
import { KIND_LABEL, stockState } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";
import type { ShopItem } from "@/lib/types";
import ItemArt from "../ItemArt";
import StockBadge from "../StockBadge";

function StockRow({ item }: { item: ShopItem }) {
  const { setStock } = useStore();
  const [value, setValue] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const apply = (n: number | null) => {
    const r = setStock(item.id, n);
    setError(r.ok ? null : r.error);
    if (r.ok) setValue(null);
  };
  const shown = value ?? (item.stock === null ? "" : String(item.stock));

  return (
    <li className="card flex flex-wrap items-center gap-4 p-3" data-testid="stock-row">
      <div className="w-16 shrink-0"><ItemArt kind={item.kind} color={item.color} image={item.image} alt={item.name} size="xs" /></div>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-white">{item.name}</p>
        <p className="text-sm text-zinc-400">{KIND_LABEL[item.kind]} · {formatRobux(item.robuxPrice)}</p>
        <div className="mt-1 flex items-center gap-2">
          {item.stock === null ? <span className="text-xs text-zinc-500">Unlimited</span> : <StockBadge item={item} />}
        </div>
        {error && <p role="alert" className="mt-1 text-xs text-red-300">{error}</p>}
      </div>
      {item.stock === null ? (
        <button type="button" className="btn-ghost !px-3 !py-2 !text-xs" onClick={() => apply(10)} aria-label={`Make ${item.name} limited`}>
          Make limited
        </button>
      ) : (
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" className="btn-ghost !px-3 !py-2" onClick={() => apply(Math.max(0, (item.stock ?? 0) - 1))} aria-label={`Remove one ${item.name}`}>−</button>
          <input
            aria-label={`Stock for ${item.name}`}
            type="number"
            min="0"
            step="1"
            className="input !w-20 !px-3 !py-2 text-center"
            value={shown}
            onChange={(e) => setValue(e.target.value)}
            onBlur={() => value !== null && apply(Number(value))}
            onKeyDown={(e) => e.key === "Enter" && value !== null && apply(Number(value))}
          />
          <button type="button" className="btn-ghost !px-3 !py-2" onClick={() => apply((item.stock ?? 0) + 1)} aria-label={`Add one ${item.name}`}>+</button>
          <button type="button" className="btn-ghost !px-3 !py-2 !text-xs" onClick={() => apply((item.stock ?? 0) + 10)} aria-label={`Add ten ${item.name}`}>+10</button>
          <button type="button" className="btn-ghost !px-3 !py-2 !text-xs" onClick={() => apply(null)} aria-label={`Make ${item.name} unlimited`}>∞</button>
        </div>
      )}
    </li>
  );
}

/** Stock overview: limited releases, low-stock alerts and quick restocking. */
export default function StockPanel() {
  const { items } = useStore();
  const limited = items.filter((i) => i.stock !== null);
  const low = items.filter((i) => stockState(i) === "low");
  const out = items.filter((i) => stockState(i) === "sold_out");
  const units = limited.reduce((s, i) => s + (i.stock ?? 0), 0);

  const stats = [
    { label: "Limited items", value: limited.length },
    { label: "Units in stock", value: units },
    { label: "Low stock", value: low.length, warn: low.length > 0 },
    { label: "Sold out", value: out.length, warn: out.length > 0 },
  ];

  return (
    <div className="space-y-6" data-testid="stock-panel">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={`card p-4 ${s.warn ? "border-amber-400/40" : ""}`}>
            <p className="text-xs text-zinc-400">{s.label}</p>
            <p className={`mt-1 text-2xl font-black ${s.warn ? "text-amber-300" : "text-white"}`}>{s.value}</p>
          </div>
        ))}
      </div>
      {(low.length > 0 || out.length > 0) && (
        <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100" role="status">
          <strong>Restock soon:</strong> {[...out, ...low].map((i) => i.name).join(", ")}
        </div>
      )}
      <p className="text-sm text-zinc-400">
        Stock is for limited releases. Purchases happen on Roblox, so lower the count here when items sell, then Publish.
      </p>
      <ul className="space-y-3">
        {items.map((i) => <StockRow key={i.id} item={i} />)}
      </ul>
    </div>
  );
}
