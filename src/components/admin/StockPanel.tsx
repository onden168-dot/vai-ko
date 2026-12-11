"use client";

import { useMemo, useState } from "react";
import { formatRobux } from "@/lib/format";
import { type TKey, useT } from "@/lib/i18n";
import { LOW_STOCK, stockState } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";
import type { ShopItem } from "@/lib/types";
import ItemArt from "../ItemArt";
import StockBadge from "../StockBadge";

type Filter = "all" | "limited" | "low" | "sold_out" | "unlimited";

const FILTERS: Filter[] = ["all", "limited", "low", "sold_out", "unlimited"];

function matches(item: ShopItem, f: Filter): boolean {
  const s = stockState(item);
  if (f === "all") return true;
  if (f === "limited") return item.stock !== null;
  return s === f;
}

function StockRow({ item }: { item: ShopItem }) {
  const { setStock } = useStore();
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const { t, te } = useT();

  const apply = (n: number | null, note?: string) => {
    if (n !== null && (!Number.isFinite(n) || n < 0)) {
      setError(t("st.needZero"));
      return;
    }
    const r = setStock(item.id, n === null ? null : Math.round(n));
    setError(r.ok ? null : te(r.error));
    if (r.ok && note) {
      setFlash(note);
      window.setTimeout(() => setFlash(null), 1400);
    }
  };
  const current = item.stock ?? 0;
  const parsed = amount.trim() === "" ? NaN : Number(amount);
  const state = stockState(item);
  const tone =
    state === "sold_out" ? "text-red-300" : state === "low" ? "text-amber-300" : state === "unlimited" ? "text-zinc-300" : "text-emerald-300";

  return (
    <li className="card p-4" data-testid="stock-row">
      <div className="flex items-center gap-4">
        <div className="w-16 shrink-0"><ItemArt kind={item.kind} color={item.color} image={item.image} alt={item.name} size="xs" /></div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-white">{item.name}</p>
          <p className="text-sm text-zinc-400">{t(`kind.${item.kind}`)} · {formatRobux(item.robuxPrice)}</p>
          <div className="mt-1"><StockBadge item={item} /></div>
        </div>
        <div className="text-right">
          <p className={`text-3xl font-black tabular-nums ${tone}`} data-testid="stock-count">{item.stock === null ? "∞" : current}</p>
          <p className="text-[11px] text-zinc-500">{t("st.inStock")}</p>
        </div>
      </div>

      {item.stock === null ? (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
          <p className="flex-1 text-sm text-zinc-400">{t("st.unlimitedNote")}</p>
          <button type="button" className="btn-ghost !px-3 !py-2 !text-sm" onClick={() => apply(10, t("st.nowLimited"))} aria-label={t("st.makeLimitedAria", { name: item.name })}>
            {t("st.makeLimited")}
          </button>
        </div>
      ) : (
        <div className="mt-3 space-y-3 border-t border-white/10 pt-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn-ghost !border-red-400/40 !px-3 !py-2 !text-sm"
              onClick={() => apply(Math.max(0, current - 1), t("st.soldNote"))}
              disabled={current === 0}
              aria-label={t("st.sold1Aria", { name: item.name })}
            >
              {t("st.sold1")}
            </button>
            {[1, 5, 10, 50].map((n) => (
              <button
                key={n}
                type="button"
                className="btn-ghost !px-3 !py-2 !text-sm"
                onClick={() => apply(current + n, `+${n}`)}
                aria-label={t("st.addNAria", { n, name: item.name })}
              >
                +{n}
              </button>
            ))}
            <button type="button" className="btn-ghost !px-3 !py-2 !text-sm" onClick={() => apply(null, t("st.unlimited"))} aria-label={t("st.makeUnlimitedAria", { name: item.name })}>
              ∞
            </button>
          </div>
          <form
            className="flex flex-wrap items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
            }}
            noValidate
          >
            <input
              aria-label={t("st.amountAria", { name: item.name })}
              type="number"
              inputMode="numeric"
              min="0"
              step="1"
              placeholder={t("st.amount")}
              className="input !w-40 !px-3 !py-2"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <button
              type="button"
              className="btn-primary !px-4 !py-2 !text-sm"
              disabled={Number.isNaN(parsed)}
              onClick={() => {
                apply(current + parsed, `+${parsed}`);
                setAmount("");
              }}
              aria-label={t("st.addAria", { name: item.name })}
            >
              {t("st.add")}
            </button>
            <button
              type="button"
              className="btn-ghost !px-4 !py-2 !text-sm"
              disabled={Number.isNaN(parsed)}
              onClick={() => {
                apply(parsed, t("st.setTo", { n: parsed }));
                setAmount("");
              }}
              aria-label={t("st.setAria", { name: item.name })}
            >
              {t("st.set")}
            </button>
            {flash && <span className="text-sm font-semibold text-emerald-300" role="status">{flash} ✓</span>}
          </form>
        </div>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-red-300">{error}</p>}
    </li>
  );
}

/** Stock overview: search, filters, quick restock and bulk refill. */
export default function StockPanel() {
  const { items, setStock } = useStore();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [refill, setRefill] = useState("20");
  const [bulkNote, setBulkNote] = useState<string | null>(null);
  const { t } = useT();

  const limited = items.filter((i) => i.stock !== null);
  const low = items.filter((i) => stockState(i) === "low");
  const out = items.filter((i) => stockState(i) === "sold_out");
  const units = limited.reduce((s, i) => s + (i.stock ?? 0), 0);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => matches(i, filter) && (!q || i.name.toLowerCase().includes(q)));
  }, [items, filter, query]);

  const stats = [
    { label: t("st.limitedItems"), value: limited.length },
    { label: t("st.units"), value: units },
    { label: t("st.low"), value: low.length, warn: low.length > 0 },
    { label: t("st.soldOut"), value: out.length, warn: out.length > 0 },
  ];

  const refillN = Number(refill);
  const refillAll = () => {
    if (!Number.isInteger(refillN) || refillN < 1) {
      setBulkNote(t("st.needOne"));
      return;
    }
    const targets = [...out, ...low];
    targets.forEach((i) => setStock(i.id, Math.max(i.stock ?? 0, refillN)));
    setBulkNote(t("st.refilled", { n: targets.length, to: refillN }));
  };

  if (items.length === 0) {
    return (
      <div className="card p-8 text-center" data-testid="stock-empty">
        <p className="text-lg font-bold text-white">{t("st.emptyTitle")}</p>
        <p className="mt-1 text-sm text-zinc-400">{t("st.emptyBody")}</p>
      </div>
    );
  }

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
        <div className="space-y-3 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100" role="status" data-testid="restock-alert">
          <p><strong>{t("st.restock")}</strong> {[...out, ...low].map((i) => i.name).join(", ")}</p>
          <div className="flex flex-wrap items-center gap-2">
            <span>{t("st.refillTo")}</span>
            <input
              aria-label={t("st.refillAmount")}
              type="number"
              min="1"
              className="input !w-24 !px-3 !py-1.5"
              value={refill}
              onChange={(e) => setRefill(e.target.value)}
            />
            <button type="button" className="btn-primary !px-4 !py-1.5 !text-sm" onClick={refillAll} data-testid="refill-all">
              {t("st.refillAll")}
            </button>
            {bulkNote && <span className="font-semibold">{bulkNote}</span>}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="search"
          aria-label={t("st.search")}
          placeholder={t("st.search")}
          className="input sm:!w-64"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label={t("st.filter")}>
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                filter === f ? "border-[var(--brand-via)] bg-[var(--brand-via)]/20 text-white" : "border-white/10 text-zinc-400 hover:text-white"
              }`}
            >
              {t(`f.${f}` as TKey)}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-zinc-400">
        {t("st.help", { n: LOW_STOCK })}
      </p>

      {shown.length === 0 ? (
        <p className="card p-6 text-center text-sm text-zinc-400" data-testid="stock-no-match">{t("st.noMatch")}</p>
      ) : (
        <ul className="space-y-3">
          {shown.map((i) => <StockRow key={i.id} item={i} />)}
        </ul>
      )}
    </div>
  );
}
