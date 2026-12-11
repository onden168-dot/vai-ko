"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { formatRobux } from "@/lib/format";
import { KIND_LABEL, isRobloxUrl, stockState } from "@/lib/shop-data";
import type { ShopItem } from "@/lib/types";
import ItemArt from "./ItemArt";
import StockBadge from "./StockBadge";

/** A confirmation popup that sends the buyer to the real Roblox page. No payment happens on this site. */
function BuyDialog({ item, onClose }: { item: ShopItem; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      prev?.focus?.();
    };
  }, [onClose]);

  const steps =
    item.kind === "ugc"
      ? ["Open the item on Roblox", "Tap Buy and confirm with your Robux", "Wear it from your Avatar page"]
      : ["Open the item on Roblox", "Tap Buy and confirm with your Robux", "Rejoin VAI KO VC: it unlocks automatically"];

  return createPortal(
    <div className="buy-overlay fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="buy-title"
        className="buy-sheet card relative w-full max-w-md rounded-b-none p-5 sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
        data-testid="buy-dialog"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
          aria-label="Close"
        >
          ✕
        </button>
        <div className="flex items-center gap-4 pr-8">
          <div className="w-20 shrink-0"><ItemArt kind={item.kind} color={item.color} image={item.image} alt={item.name} size="xs" /></div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">{KIND_LABEL[item.kind]}</p>
            <h2 id="buy-title" className="truncate text-xl font-black text-white">{item.name}</h2>
            <p className="text-gradient-animated text-lg font-black">{formatRobux(item.robuxPrice)}</p>
            <StockBadge item={item} />
          </div>
        </div>

        <ol className="mt-5 space-y-2">
          {steps.map((s, n) => (
            <li key={s} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-zinc-300">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-gradient text-xs font-bold text-white">{n + 1}</span>
              {s}
            </li>
          ))}
        </ol>

        <p className="mt-4 text-xs text-zinc-500">
          You pay on roblox.com with your own account. Never give anyone your password.
        </p>

        <a
          href={item.robloxUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary btn-shine mt-4 w-full !py-3.5 !text-base"
          data-testid="buy-continue"
          onClick={onClose}
        >
          Continue to Roblox ↗
        </a>
      </div>
    </div>,
    document.body,
  );
}

export default function BuyButton({ item, className = "", full = false }: { item: ShopItem; className?: string; full?: boolean }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  if (stockState(item) === "sold_out") {
    return (
      <span className={`btn-ghost cursor-not-allowed opacity-60 ${full ? "w-full" : ""} ${className}`} aria-disabled="true" data-testid="sold-out">
        Sold out
      </span>
    );
  }
  if (!isRobloxUrl(item.robloxUrl)) {
    return (
      <span className={`btn-ghost cursor-not-allowed opacity-60 ${full ? "w-full" : ""} ${className}`} aria-disabled="true" data-testid="coming-soon">
        Coming soon
      </span>
    );
  }
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`btn-primary btn-shine ${full ? "w-full" : ""} ${className}`}
        data-testid="buy-button"
        aria-haspopup="dialog"
        aria-label={`Buy ${item.name}`}
      >
        Buy now
      </button>
      {open && <BuyDialog item={item} onClose={close} />}
    </>
  );
}
