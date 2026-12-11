"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { SearchIcon } from "@/components/Icons";
import ItemCard from "@/components/ItemCard";
import { Container, Loading, PageHeader } from "@/components/PageShell";
import { useT } from "@/lib/i18n";
import { KIND_LABEL } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";
import type { ItemKind } from "@/lib/types";

type Sort = "featured" | "price_asc" | "price_desc";
const KINDS: (ItemKind | "all")[] = ["all", "rank", "gamepass", "ugc", "bundle", "other"];

function StoreContent() {
  const params = useSearchParams();
  const { items } = useStore();
  const { t } = useT();
  const initialKind = params.get("kind");
  const [kind, setKind] = useState<ItemKind | "all">(
    KINDS.find((k) => k !== "all" && k === initialKind) ?? "all",
  );
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [sort, setSort] = useState<Sort>("featured");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter(
      (i) =>
        i.active &&
        (kind === "all" || i.kind === kind) &&
        (!q || `${i.name} ${i.description} ${i.perks.join(" ")} ${KIND_LABEL[i.kind]} ${t(`kind.${i.kind}`)}`.toLowerCase().includes(q)),
    );
    if (sort === "price_asc") return [...list].sort((a, b) => a.robuxPrice - b.robuxPrice);
    if (sort === "price_desc") return [...list].sort((a, b) => b.robuxPrice - a.robuxPrice);
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [items, kind, query, sort]);

  return (
    <Container>
      <PageHeader eyebrow={t("store.eyebrow")} title={t("store.title")} subtitle={t("store.subtitle")} />

      <div className="mb-4 flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label={t("store.category")}>
        {KINDS.map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={kind === k}
            data-testid={`kind-${k}`}
            onClick={() => setKind(k)}
            className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              kind === k ? "bg-brand-gradient text-white" : "glass text-zinc-300 hover:bg-white/10"
            }`}
          >
            {t(`tab.${k}`)}
          </button>
        ))}
      </div>

      <div className="card reveal mb-6 grid gap-3 p-4 sm:grid-cols-[2fr_1fr]">
        <div className="relative">
          <label htmlFor="store-search" className="sr-only">{t("store.search")}</label>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-zinc-500" />
          <input id="store-search" data-testid="store-search" className="input !pl-11" placeholder={t("store.searchPh")} value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select aria-label={t("store.sort")} data-testid="sort" className="input" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
          <option value="featured">{t("sort.featured")}</option>
          <option value="price_asc">{t("sort.asc")}</option>
          <option value="price_desc">{t("sort.desc")}</option>
        </select>
      </div>

      <p className="mb-4 text-sm text-zinc-400" data-testid="result-count">{t(results.length === 1 ? "store.count1" : "store.countN", { n: results.length })}</p>

      {items.filter((i) => i.active).length === 0 ? (
        <div className="card edge-pulse reveal p-12 text-center" data-testid="empty-shop">
          <p className="text-gradient-animated text-3xl font-black">{t("store.comingSoon")}</p>
          <p className="mt-3 text-zinc-400">{t("store.comingBody")}</p>
        </div>
      ) : results.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="text-lg font-semibold text-white">{t("store.nothing")}</p>
          <button type="button" className="btn-ghost mt-6" onClick={() => { setQuery(""); setKind("all"); }}>{t("store.showAll")}</button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((i, n) => <ItemCard key={i.id} item={i} index={n} />)}
        </div>
      )}
    </Container>
  );
}

export default function StorePage() {
  return (
    <Suspense fallback={<Loading />}>
      <StoreContent />
    </Suspense>
  );
}
