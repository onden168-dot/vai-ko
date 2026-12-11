"use client";

import { useT } from "@/lib/i18n";

export function PageHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <div className="animate-fade-up mb-8">
      {eyebrow && <p className="text-xs font-semibold tracking-[0.2em] text-amber-300 uppercase">{eyebrow}</p>}
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h1>
      {subtitle && <p className="mt-2 max-w-2xl text-zinc-400">{subtitle}</p>}
    </div>
  );
}

export function Loading({ label }: { label?: string }) {
  const { t } = useT();
  return (
    <div className="flex min-h-[40vh] items-center justify-center" role="status">
      <div className="flex items-center gap-3 text-zinc-400">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-red-400 border-t-transparent" />
        {label ?? t("loading")}
      </div>
    </div>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 ${className}`}>{children}</div>;
}
