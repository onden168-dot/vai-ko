"use client";

import Link from "next/link";
import { isRobloxUrl } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";
import Logo from "./Logo";

export default function Footer() {
  const { settings } = useStore();
  return (
    <footer className="mt-24 border-t border-white/5 bg-ink-soft/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">{settings.supportText}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Shop</h3>
          <ul className="mt-3 space-y-2 text-sm text-zinc-400">
            <li><Link className="hover:text-white" href="/store?kind=rank">Ranks</Link></li>
            <li><Link className="hover:text-white" href="/store?kind=gamepass">Game Passes</Link></li>
            <li><Link className="hover:text-white" href="/store?kind=ugc">Clothing</Link></li>
            <li><Link className="hover:text-white" href="/store?kind=other">Items</Link></li>
          </ul>
        </div>
        {(isRobloxUrl(settings.gameUrl) || isRobloxUrl(settings.groupUrl)) && (
        <div>
          <h3 className="text-sm font-semibold text-white">Roblox</h3>
          <ul className="mt-3 space-y-2 text-sm text-zinc-400">
            {isRobloxUrl(settings.gameUrl) && <li><a className="hover:text-white" href={settings.gameUrl} target="_blank" rel="noopener noreferrer">Play the game</a></li>}
            {isRobloxUrl(settings.groupUrl) && <li><a className="hover:text-white" href={settings.groupUrl} target="_blank" rel="noopener noreferrer">Join the group</a></li>}
          </ul>
        </div>
        )}
      </div>
      <div className="border-t border-white/5 px-4 py-6 text-center text-xs leading-relaxed text-zinc-500 sm:px-6">
        <p>All purchases are completed on Roblox. We will never ask for your Roblox password.</p>
        <p className="mt-1">
          Roblox and Robux are trademarks of Roblox Corporation. {settings.shopName} is not affiliated with or endorsed by Roblox Corporation.
        </p>
        <p className="mt-1">© {new Date().getFullYear()} {settings.footerText}</p>
      </div>
    </footer>
  );
}
