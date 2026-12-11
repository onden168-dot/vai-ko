"use client";

import Link from "next/link";
import { ArrowRightIcon, GiftIcon, ShieldIcon, UserIcon } from "@/components/Icons";
import CountUp from "@/components/CountUp";
import ItemArt from "@/components/ItemArt";
import ItemCard from "@/components/ItemCard";
import PlayButton from "@/components/PlayButton";
import { formatRobux } from "@/lib/format";
import { isRobloxUrl } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";

const features = [
  { icon: ShieldIcon, title: "Safe on Roblox", body: "You pay on roblox.com with your own account. We never ask for your password." },
  { icon: UserIcon, title: "Instant in game", body: "Ranks and passes unlock automatically the next time you join VAI KO VC." },
  { icon: GiftIcon, title: "Premium items", body: "Hand-picked items for VAI KO VC, managed by the VAI KO team." },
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
            {settings.heroTitle.split(/\s+/).filter(Boolean).map((w, i) => (
              <span key={`${w}-${i}`} className="word" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                {w}&nbsp;
              </span>
            ))}
            <span className="word" style={{ "--d": `${settings.heroTitle.split(/\s+/).filter(Boolean).length * 90 + 60}ms` } as React.CSSProperties}>
              <span className="text-gradient-animated">{settings.heroHighlight}</span>
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">{settings.heroSubtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/store" className="btn-primary btn-shine !px-6 !py-3.5 !text-base" data-testid="hero-shop">
              Open the shop <ArrowRightIcon width={18} height={18} />
            </Link>
            {isRobloxUrl(settings.gameUrl) ? (
              <PlayButton className="!bg-none !bg-white/10 !px-6 !py-3.5 !text-base" />
            ) : null}
          </div>
          {active.length > 0 && (
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-3">
            {[
              ["Items", active.length],
              ["Ranks & passes", active.filter((i) => i.kind === "rank" || i.kind === "gamepass").length],
              ["Limited", active.filter((i) => i.stock !== null).length],
            ].map(([k, v]) => (
              <div key={k} className="card reveal px-3 py-3 text-center transition hover:border-white/25">
                <dt className="text-[11px] text-zinc-500">{k}</dt>
                <dd className="mt-0.5 text-lg font-extrabold text-white"><CountUp value={Number(v)} /></dd>
              </div>
            ))}
          </dl>
          )}
        </div>
        {!hero && (
          <div className="float-soft relative mx-auto w-full max-w-md" data-testid="hero-empty">
            <div className="animate-glow absolute inset-0 -z-10 rounded-full bg-brand-gradient opacity-40 blur-3xl" />
            <div className="card edge-pulse grid aspect-[1.35/1] place-items-center overflow-hidden">
              <div className="text-center">
                <p className="text-gradient-animated text-5xl font-black sm:text-6xl">{settings.shopName}</p>
                <p className="mt-3 text-sm font-semibold tracking-[0.3em] text-zinc-400 uppercase">New items soon</p>
              </div>
            </div>
          </div>
        )}
        {hero && (
          <Link href={`/item?id=${hero.id}`} className="group animate-float relative mx-auto block w-full max-w-md" aria-label={`View ${hero.name}`}>
            <div className="animate-glow absolute inset-0 -z-10 rounded-full bg-brand-gradient opacity-40 blur-3xl" />
            <ItemArt kind={hero.kind} color={hero.color} image={hero.image} alt={hero.name} badge={hero.badge} size="lg" className="shadow-2xl shadow-black/70" />
            <div className="glass-strong relative mx-auto -mt-3 flex w-[88%] items-center justify-between rounded-2xl px-4 py-3">
              <span className="text-sm font-semibold text-white">{hero.name}</span>
              <span className="text-base font-black whitespace-nowrap text-white">{formatRobux(hero.robuxPrice)}</span>
            </div>
          </Link>
        )}
      </section>

      <div className="marquee relative overflow-hidden border-y border-white/5 bg-white/[0.02] py-3" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap text-sm font-semibold text-zinc-400">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex gap-10">
              {["Safe on Roblox", "Premium items", "Instant in game", "Never share your password", ...active.map((i) => i.name)].map((t, i) => (
                <span key={`${dup}-${i}`} className="flex items-center gap-10">
                  {t}
                  <span className="text-gradient">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="reveal mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-amber-300/90 uppercase">Featured</p>
            <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">Top picks</h2>
          </div>
          <Link href="/store" className="text-sm font-semibold text-amber-200 hover:text-amber-100">See all →</Link>
        </div>
        {featured.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((i, n) => <ItemCard key={i.id} item={i} index={n} />)}
          </div>
        ) : (
          <div className="card edge-pulse reveal p-10 text-center" data-testid="empty-featured">
            <p className="text-xl font-bold text-white">The shop is getting ready</p>
            <p className="mt-2 text-zinc-400">New items are coming soon. Stay tuned!</p>
          </div>
        )}
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 pt-16 sm:px-6 md:grid-cols-3">
        {features.map(({ icon: Icon, title, body }, i) => (
          <div key={title} className="card reveal group p-6 transition hover:-translate-y-1 hover:border-white/20" style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}>
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white shadow-lg transition group-hover:scale-110 group-hover:rotate-6"><Icon /></span>
            <h3 className="mt-4 font-bold text-white">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{body}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="card reveal relative overflow-hidden p-6 sm:p-10">
          <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full blur-3xl" style={{ background: "var(--glow-b)" }} />
          <h2 className="relative text-2xl font-extrabold text-white sm:text-3xl">How to buy</h2>
          <ol className="relative mt-6 grid gap-6 sm:grid-cols-3">
            {[
              ["1", "Pick an item", "Choose what you want from the shop."],
              ["2", "Buy on Roblox", "Tap “Buy on Roblox” and confirm with your Robux on roblox.com."],
              ["3", "Join the game", "Rejoin VAI KO VC — your purchase is ready."],
            ].map(([n, t, b]) => (
              <li key={n} className="reveal flex gap-4" style={{ "--delay": `${Number(n) * 120}ms` } as React.CSSProperties}>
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
