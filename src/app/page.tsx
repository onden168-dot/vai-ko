"use client";

import Link from "next/link";
import { ArrowRightIcon, GiftIcon, ShieldIcon, UserIcon } from "@/components/Icons";
import ItemArt from "@/components/ItemArt";
import ItemCard from "@/components/ItemCard";
import PlayButton from "@/components/PlayButton";
import { formatRobux } from "@/lib/format";
import { isRobloxUrl } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";

const features = [
  { icon: ShieldIcon, title: "Safe on Roblox", body: "You pay on roblox.com with your own account. We never ask for your password." },
  { icon: UserIcon, title: "Instant in game", body: "Ranks and passes unlock automatically the next time you join VAI KO VC." },
  { icon: GiftIcon, title: "VAI KO outfits", body: "Wear the official VAI KO clothing on your avatar in every game." },
];

export default function HomePage() {
  const { items, settings } = useStore();
  const active = items.filter((i) => i.active);
  const featured = active.filter((i) => i.featured).slice(0, 3);
  const hero = active.find((i) => i.badge === "Best value") ?? featured[0] ?? active[0];

  return (
    <>
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-10 pb-16 sm:px-6 md:grid-cols-2 md:pt-20">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Official {settings.shopName} shop
          </span>
          <h1 className="mt-5 text-4xl leading-[1.05] font-black tracking-tight text-balance text-white sm:text-5xl lg:text-6xl" data-testid="hero-title">
            {settings.heroTitle} <span className="text-gradient">{settings.heroHighlight}</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">{settings.heroSubtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/store" className="btn-primary !px-6 !py-3.5 !text-base" data-testid="hero-shop">
              Open the shop <ArrowRightIcon width={18} height={18} />
            </Link>
            {isRobloxUrl(settings.gameUrl) ? (
              <PlayButton className="!bg-none !bg-white/10 !px-6 !py-3.5 !text-base" />
            ) : null}
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-3">
            {[
              ["Ranks", active.filter((i) => i.kind === "rank").length],
              ["Passes", active.filter((i) => i.kind === "gamepass").length],
              ["Outfits", active.filter((i) => i.kind === "ugc").length],
            ].map(([k, v]) => (
              <div key={k} className="card px-3 py-3 text-center">
                <dt className="text-[11px] text-zinc-500">{k}</dt>
                <dd className="mt-0.5 text-lg font-extrabold text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        {hero && (
          <Link href={`/item?id=${hero.id}`} className="group animate-float relative mx-auto block w-full max-w-md" aria-label={`View ${hero.name}`}>
            <div className="absolute inset-0 -z-10 rounded-full bg-brand-gradient opacity-30 blur-3xl" />
            <ItemArt kind={hero.kind} color={hero.color} badge={hero.badge} size="lg" className="shadow-2xl shadow-black/70" />
            <div className="glass-strong relative mx-auto -mt-3 flex w-[88%] items-center justify-between rounded-2xl px-4 py-3">
              <span className="text-sm font-semibold text-white">{hero.name}</span>
              <span className="text-base font-black whitespace-nowrap text-white">{formatRobux(hero.robuxPrice)}</span>
            </div>
          </Link>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-amber-300/90 uppercase">Featured</p>
            <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">Top picks</h2>
          </div>
          <Link href="/store" className="text-sm font-semibold text-amber-200 hover:text-amber-100">See all →</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((i, n) => <ItemCard key={i.id} item={i} index={n} />)}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 pt-16 sm:px-6 md:grid-cols-3">
        {features.map(({ icon: Icon, title, body }, i) => (
          <div key={title} className="card animate-fade-up p-6" style={{ animationDelay: `${i * 80}ms` }}>
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white"><Icon /></span>
            <h3 className="mt-4 font-bold text-white">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{body}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="card relative overflow-hidden p-6 sm:p-10">
          <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full blur-3xl" style={{ background: "var(--glow-b)" }} />
          <h2 className="relative text-2xl font-extrabold text-white sm:text-3xl">How to buy</h2>
          <ol className="relative mt-6 grid gap-6 sm:grid-cols-3">
            {[
              ["1", "Pick an item", "Choose a rank, game pass or outfit here."],
              ["2", "Buy on Roblox", "Tap “Buy on Roblox” and confirm with your Robux on roblox.com."],
              ["3", "Join the game", "Rejoin VAI KO VC — your rank or pass is active."],
            ].map(([n, t, b]) => (
              <li key={n} className="flex gap-4">
                <span className="text-gradient text-4xl font-black">{n}</span>
                <div>
                  <p className="font-semibold text-white">{t}</p>
                  <p className="mt-1 text-sm text-zinc-400">{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
