"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import BuyButton from "@/components/BuyButton";
import { InfoIcon } from "@/components/Icons";
import ItemArt from "@/components/ItemArt";
import ItemCard from "@/components/ItemCard";
import StockBadge from "@/components/StockBadge";
import { Container, Loading } from "@/components/PageShell";
import { formatRobux } from "@/lib/format";
import { KIND_LABEL } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";

function ItemView() {
  const params = useSearchParams();
  const id = params.get("id") ?? "";
  const { ready, getItem, items } = useStore();
  if (!ready) return <Loading />;

  const item = getItem(id);
  if (!item || !item.active) {
    return (
      <Container className="text-center">
        <div className="card mx-auto max-w-md p-10">
          <h1 className="text-2xl font-bold text-white">Item not found</h1>
          <Link href="/store" className="btn-primary mt-6">Back to shop</Link>
        </div>
      </Container>
    );
  }
  const related = items.filter((i) => i.active && i.id !== item.id && i.kind === item.kind).slice(0, 3);
  const how =
    item.kind === "ugc"
      ? "After buying, the item is in your Roblox inventory. Equip it from the Avatar editor."
      : item.kind === "other"
        ? "After buying, rejoin VAI KO VC to receive it."
        : "After buying, rejoin VAI KO VC. Your rank or pass activates automatically.";

  return (
    <Container>
      <nav className="mb-6 text-sm text-zinc-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-white">Home</Link> <span className="mx-1">/</span>
        <Link href={`/store?kind=${item.kind}`} className="hover:text-white">{KIND_LABEL[item.kind]}</Link> <span className="mx-1">/</span>
        <span className="text-zinc-300">{item.name}</span>
      </nav>
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="group animate-fade-up float-soft">
          <ItemArt kind={item.kind} color={item.color} image={item.image} alt={item.name} badge={item.badge} size="lg" className="shadow-2xl shadow-black/70" />
        </div>
        <div className="animate-fade-up [animation-delay:80ms]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">{KIND_LABEL[item.kind]}</span>
            <StockBadge item={item} />
          </div>
          <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl" data-testid="item-title">{item.name}</h1>
          <p className="mt-4 text-4xl font-black text-white">{formatRobux(item.robuxPrice)}</p>
          <p className="mt-5 leading-relaxed text-zinc-300">{item.description}</p>
          {item.perks.length > 0 && (
            <ul className="card mt-6 space-y-2 p-5">
              {item.perks.map((p) => (
                <li key={p} className="flex gap-3 text-zinc-200"><span className="text-emerald-400">✓</span>{p}</li>
              ))}
            </ul>
          )}
          <div className="mt-6"><BuyButton item={item} full className="!py-4 !text-base" /></div>
          <div className="mt-5 flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-300">
            <InfoIcon className="mt-0.5 shrink-0 text-amber-300" />
            <p>{how} Payment happens on roblox.com — never give anyone your password.</p>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 text-xl font-bold text-white">More {KIND_LABEL[item.kind].toLowerCase()} items</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((i, n) => <ItemCard key={i.id} item={i} index={n} />)}
          </div>
        </section>
      )}
    </Container>
  );
}

export default function ItemPage() {
  return (
    <Suspense fallback={<Loading />}>
      <ItemView />
    </Suspense>
  );
}
