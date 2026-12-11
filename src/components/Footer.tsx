"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";
import { isRobloxUrl } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";
import Logo from "./Logo";

export default function Footer() {
  const { settings } = useStore();
  const { t, pick } = useT();
  return (
    <footer className="mt-24 border-t border-amber-400/10 bg-ink-soft/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">{pick(settings.supportText, settings.supportTextKm)}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-amber-200">{t("footer.shop")}</h3>
          <ul className="mt-3 space-y-2 text-sm text-zinc-400">
            <li><Link className="hover:text-white" href="/store?kind=rank">{t("tab.rank")}</Link></li>
            <li><Link className="hover:text-white" href="/store?kind=gamepass">{t("tab.gamepass")}</Link></li>
            <li><Link className="hover:text-white" href="/store?kind=ugc">{t("tab.ugc")}</Link></li>
            <li><Link className="hover:text-white" href="/store?kind=bundle">{t("tab.bundle")}</Link></li>
            <li><Link className="hover:text-white" href="/store?kind=other">{t("tab.other")}</Link></li>
          </ul>
        </div>
        {(isRobloxUrl(settings.gameUrl) || isRobloxUrl(settings.groupUrl)) && (
          <div>
            <h3 className="text-sm font-semibold text-amber-200">Roblox</h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              {isRobloxUrl(settings.gameUrl) && <li><a className="hover:text-white" href={settings.gameUrl} target="_blank" rel="noopener noreferrer">{t("footer.play")}</a></li>}
              {isRobloxUrl(settings.groupUrl) && <li><a className="hover:text-white" href={settings.groupUrl} target="_blank" rel="noopener noreferrer">{t("footer.group")}</a></li>}
            </ul>
          </div>
        )}
      </div>
      <div className="border-t border-white/5 px-4 py-6 text-center text-xs leading-relaxed text-zinc-500 sm:px-6">
        <p>{t("footer.note1")}</p>
        <p className="mt-1">{t("footer.note2", { name: settings.shopName })}</p>
        <p className="mt-1">© {new Date().getFullYear()} {settings.footerText}</p>
      </div>
    </footer>
  );
}
