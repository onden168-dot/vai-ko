"use client";

import Link from "next/link";
import { useStore } from "@/lib/store-context";

export default function Logo({ onClick }: { onClick?: () => void }) {
  const { settings } = useStore();
  const name = settings.shopName.trim() || "VAI KO";
  const sep = name.includes("-") ? "-" : " ";
  const [first, ...rest] = name.split(sep);
  const words = name.split(/[\s-]+/).filter(Boolean);
  const initials =
    (words.length > 1 ? words.map((w) => w[0]).join("") : name.replace(/[^A-Za-z0-9]/g, "")).slice(0, 2).toUpperCase() || "VK";
  return (
    <Link href="/" onClick={onClick} className="group flex items-center gap-2.5" aria-label={`${name} home`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient text-sm font-black text-white shadow-lg shadow-black/50 transition group-hover:rotate-6">
        {initials}
      </span>
      <span className="leading-tight">
        <span className="block text-lg font-extrabold tracking-tight text-white">
          {rest.length ? (
            <>
              {first}
              {sep}
              <span className="text-gradient">{rest.join(sep)}</span>
            </>
          ) : (
            <span className="text-gradient">{name}</span>
          )}
        </span>
        {settings.tagline && <span className="block text-[10px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">{settings.tagline}</span>}
      </span>
    </Link>
  );
}
