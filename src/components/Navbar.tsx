"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ADMIN_PATH } from "@/lib/config";
import { LangToggle, useT } from "@/lib/i18n";
import { useStore } from "@/lib/store-context";
import { CloseIcon, LogoutIcon, MenuIcon } from "./Icons";
import Logo from "./Logo";
import PlayButton from "./PlayButton";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isAdmin, logout } = useStore();
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/store", label: t("nav.shop") },
    ...(isAdmin ? [{ href: ADMIN_PATH, label: t("nav.studio") }] : []),
  ];
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <header className={`glass-strong sticky top-0 z-40 border-x-0 border-t-0 transition-shadow duration-300 ${scrolled ? "nav-scrolled" : ""}`}>
      <nav className={`mx-auto flex max-w-7xl transition-[height] duration-300 ${scrolled ? "h-14" : "h-16"} items-center justify-between px-4 sm:px-6`} aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  isActive(l.href) ? "bg-white/10 text-white" : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          {isAdmin && (
            <button type="button" onClick={handleLogout} className="hidden items-center gap-2 rounded-xl px-3 py-2 text-sm text-zinc-300 hover:bg-white/10 hover:text-white md:flex">
              <LogoutIcon width={18} height={18} /> {t("nav.logout")}
            </button>
          )}
          <LangToggle />
          <PlayButton className="hidden !py-2 md:inline-flex" />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl text-zinc-300 transition hover:bg-white/10 md:hidden"
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={open}
            data-testid="mobile-menu-toggle"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="animate-fade-up border-t border-white/5 px-4 pb-4 md:hidden" data-testid="mobile-menu">
          <ul className="flex flex-col gap-1 pt-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-base font-medium ${isActive(l.href) ? "bg-white/10 text-white" : "text-zinc-300 hover:bg-white/5"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-2"><PlayButton className="w-full" /></li>
            {isAdmin && (
              <li>
                <button type="button" onClick={handleLogout} className="btn-ghost w-full">
                  <LogoutIcon width={18} height={18} /> {t("nav.logout")}
                </button>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
