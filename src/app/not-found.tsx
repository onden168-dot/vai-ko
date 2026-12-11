"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";

export default function NotFound() {
  const { t } = useT();
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <p className="text-gradient text-7xl font-black">404</p>
      <h1 className="mt-4 text-2xl font-bold text-white">{t("nf.title")}</h1>
      <p className="mt-2 text-zinc-400">{t("nf.body")}</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-primary">{t("nf.home")}</Link>
        <Link href="/store" className="btn-ghost">{t("nf.shop")}</Link>
      </div>
    </div>
  );
}
