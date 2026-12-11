"use client";

import { type TKey, useT } from "@/lib/i18n";
import { isSafeImage } from "@/lib/shop-data";
import type { ItemBadge, ItemKind } from "@/lib/types";

function Emblem({ kind, color }: { kind: ItemKind; color: string }) {
  if (kind === "rank") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <path d="M50 6l36 14v28c0 22-15 38-36 46C29 86 14 70 14 48V20z" fill={color} />
        <path d="M50 6l36 14v28c0 22-15 38-36 46z" fill="#000" opacity="0.18" />
        <path d="M50 16l27 10v22c0 16-11 29-27 35-16-6-27-19-27-35V26z" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M30 56l8-18 12 10 12-10 8 18z" fill="#fff" />
        <rect x="30" y="58" width="40" height="6" rx="2" fill="#fff" />
      </svg>
    );
  }
  if (kind === "gamepass") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <rect x="8" y="22" width="84" height="56" rx="12" fill={color} />
        <rect x="8" y="50" width="84" height="28" rx="12" fill="#000" opacity="0.18" />
        <circle cx="8" cy="50" r="8" fill="#0e0b16" />
        <circle cx="92" cy="50" r="8" fill="#0e0b16" />
        <path d="M56 30L40 54h11l-4 16 16-24H52z" fill="#fff" />
      </svg>
    );
  }
  if (kind === "bundle") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <rect x="12" y="40" width="76" height="50" rx="8" fill={color} />
        <rect x="50" y="40" width="38" height="50" rx="8" fill="#000" opacity="0.18" />
        <rect x="8" y="30" width="84" height="16" rx="5" fill={color} />
        <rect x="8" y="38" width="84" height="8" rx="4" fill="#000" opacity="0.15" />
        <rect x="44" y="30" width="12" height="60" fill="#fbbf24" />
        <path d="M50 30c-6-14-26-16-24-4 1 6 14 6 24 4zM50 30c6-14 26-16 24-4-1 6-14 6-24 4z" fill="#fbbf24" />
        <path d="M30 62l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1zM70 62l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fff" opacity="0.9" />
      </svg>
    );
  }
  if (kind === "other") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <path d="M50 8l38 20v44L50 92 12 72V28z" fill={color} />
        <path d="M50 50L88 28v44L50 92z" fill="#000" opacity="0.22" />
        <path d="M50 50L12 28 50 8l38 20z" fill="#fff" opacity="0.18" />
        <path d="M50 36l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#fff" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      <path d="M34 12h32l22 16-10 16-8-5v49H30V39l-8 5-10-16z" fill={color} />
      <path d="M50 12v77H30V39l-8 5-10-16 22-16z" fill="#fff" opacity="0.08" />
      <path d="M38 12c2 8 22 8 24 0" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2.5" />
      <path d="M44 48c4-6 12-6 14 0-6-2-10 2-8 8-4-2-6-5-6-8z" fill="#fff" opacity="0.85" />
    </svg>
  );
}

/** Original artwork for a shop item (no third-party logos). */
export default function ItemArt({
  kind,
  color,
  badge = "",
  size = "md",
  className = "",
  image,
  alt = "",
}: {
  image?: string;
  alt?: string;
  kind: ItemKind;
  color: string;
  badge?: ItemBadge;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const { t } = useT();
  const emblem =
    size === "lg" ? "h-44 w-44 sm:h-52 sm:w-52" : size === "sm" ? "h-24 w-24" : size === "xs" ? "h-9 w-9" : "h-32 w-32";
  return (
    <div
      className={`relative grid aspect-[1.35/1] w-full place-items-center overflow-hidden rounded-2xl border border-white/10 ${className}`}
      style={{ background: `radial-gradient(90% 80% at 50% 10%, ${color}55, transparent 60%), #0e0b16` }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.12)_45%,transparent_60%)] bg-[length:200%_100%] opacity-0 transition-opacity duration-500 group-hover:animate-shimmer group-hover:opacity-100" />
      <div className="absolute -bottom-10 left-1/2 h-32 w-48 -translate-x-1/2 rounded-full blur-3xl" style={{ background: `${color}66` }} />
      {badge && (
        <span className="absolute top-3 left-3 z-10 rounded-full bg-brand-gradient px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase shadow">{t(`badge.${badge}` as TKey)}</span>
      )}
      {isSafeImage(image) ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </>
      ) : (
      <div className={`relative ${emblem} drop-shadow-[0_14px_20px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.03]`}>
        <Emblem kind={kind} color={color} />
      </div>
      )}
    </div>
  );
}
