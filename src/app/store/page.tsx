"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { SearchIcon } from "@/components/Icons";
import ItemCard from "@/components/ItemCard";
import { Container, Loading, PageHeader } from "@/components/PageShell";
import { KIND_LABEL } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";
import type { ItemKind } from "@/lib/types";

type Sort = "featured" | "price_asc" | "price_desc";
const KINDS: (ItemKind | "all")[] = ["all", "rank", "gamepass", "ugc", "other"];
const TAB_LABEL: Record<ItemKind | "all", string> = { all: "All", rank: "Ranks", gamepass: "Game Passes", ugc: "Clothing", other: "Items" };

function StoreContent() {
  const params = useSearchParams();
  const { items } = useStore();
  const initialKind = params.get("kind");
  const [kind, setKind] = useState<ItemKind | "all">(
    initialKind === "rank" || initialKind === "gamepass" || initialKind === "ugc" || initialKind === "other" ? initialKind : "all",
  );
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [sort, setSort] = useState<Sort>("featured");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter(
      (i) =>
        i.active &&
        (kind === "all" || i.kind === kind) &&
        (!q || `${i.name} ${i.description} ${i.perks.join(" ")} ${KIND_LABEL[i.kind]}`.toLowerCase().includes(q)),
    );
    if (sort === "price_asc") return [...list].sort((a, b) => a.robuxPrice - b.robuxPrice);
    if (sort === "price_desc") return [...list].sort((a, b) => b.robuxPrice - a.robuxPrice);
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [items, kind, query, sort]);

  return (
    <Container>
      <PageHeader eyebrow="Shop" title="Ranks, passes & outfits" subtitle="Prices are in Robux. Every purchase is completed on Roblox." />

      <div className="mb-4 flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Category">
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
            {TAB_LABEL[k]}
          </button>
        ))}
      </div>

      <div className="card reveal mb-6 grid gap-3 p-4 sm:grid-cols-[2fr_1fr]">
        <div className="relative">
          <label htmlFor="store-search" className="sr-only">Search</label>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-zinc-500" />
          <input id="store-search" data-testid="store-search" className="input !pl-11" placeholder="Search VIP, speed, hoodie…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select aria-label="Sort" data-testid="sort" className="input" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
          <option value="featured">Featured</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
      </div>

      <p className="mb-4 text-sm text-zinc-400" data-testid="result-count">{results.length} {results.length === 1 ? "item" : "items"}</p>

      {items.filter((i) => i.active).length === 0 ? (
        <div className="card edge-pulse reveal p-12 text-center" data-testid="empty-shop">
          <p className="text-gradient-animated text-3xl font-black">Coming soon</p>
          <p className="mt-3 text-zinc-400">New items are being added. Check back soon!</p>
        </div>
      ) : results.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="text-lg font-semibold text-white">Nothing found</p>
          <button type="button" className="btn-ghost mt-6" onClick={() => { setQuery(""); setKind("all"); }}>Show everything</button>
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
