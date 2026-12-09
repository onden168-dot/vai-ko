import Link from "next/link";
import { KIND_LABEL } from "@/lib/shop-data";
import { formatRobux } from "@/lib/format";
import type { ShopItem } from "@/lib/types";
import BuyButton from "./BuyButton";
import ItemArt from "./ItemArt";

export default function ItemCard({ item, index = 0 }: { item: ShopItem; index?: number }) {
  return (
    <article
      className={`group card animate-fade-up flex flex-col p-3 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-2xl hover:shadow-black/60 ${
        item.badge === "Best value" ? "ring-1 ring-amber-300/40" : ""
      }`}
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
      data-testid="item-card"
    >
      <Link href={`/item?id=${item.id}`} className="block" aria-label={`View ${item.name}`}>
        <ItemArt kind={item.kind} color={item.color} badge={item.badge} size="sm" />
      </Link>
      <div className="flex flex-1 flex-col px-1 pt-4 pb-1">
        <span className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">{KIND_LABEL[item.kind]}</span>
        <Link href={`/item?id=${item.id}`} className="mt-1 text-lg font-bold text-white hover:text-amber-200">{item.name}</Link>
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
