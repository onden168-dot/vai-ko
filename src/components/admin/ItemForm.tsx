"use client";

import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";
import { BADGES, KIND_LABEL } from "@/lib/shop-data";
import type { ItemBadge, ItemInput, ItemKind, ShopItem } from "@/lib/types";
import { CloseIcon } from "../Icons";

/** Shrinks an uploaded picture so the shop data stays small and loads fast. */
function resizeImage(file: File, max: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.width * scale));
      c.height = Math.max(1, Math.round(img.height * scale));
      const ctx = c.getContext("2d");
      if (!ctx) return reject(new Error("no canvas"));
      ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      let out = c.toDataURL("image/webp", 0.82);
      if (!out.startsWith("data:image/webp")) out = c.toDataURL("image/jpeg", 0.85);
      resolve(out);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("bad image"));
    };
    img.src = url;
  });
}

const COLORS = ["#dc2626", "#22c55e", "#3b82f6", "#f59e0b", "#ef4444", "#a855f7", "#ec4899", "#14b8a6", "#18181b"];

export default function ItemForm({
  initial,
  onCancel,
  onSubmit,
}: {
  initial: ShopItem | null;
  onCancel: () => void;
  onSubmit: (input: ItemInput) => string | null;
}) {
  const [f, setF] = useState({
    kind: (initial?.kind ?? "rank") as ItemKind,
    name: initial?.name ?? "",
    robuxPrice: String(initial?.robuxPrice ?? 100),
    description: initial?.description ?? "",
    perks: (initial?.perks ?? []).join("\n"),
    robloxUrl: initial?.robloxUrl ?? "",
    badge: (initial?.badge ?? "") as ItemBadge,
    color: initial?.color ?? COLORS[0],
    active: initial?.active ?? true,
    featured: initial?.featured ?? false,
    limited: initial ? initial.stock !== null : false,
    stock: String(initial?.stock ?? 10),
    image: initial?.image ?? "",
  });
  const [imgBusy, setImgBusy] = useState(false);
  const { t, te } = useT();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onCancel]);

  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((s) => ({ ...s, [k]: v }));

  async function onPickImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!/^image\/(png|jpe?g|webp|gif)$/.test(file.type)) {
      setError(t("form.badFile"));
      return;
    }
    setImgBusy(true);
    try {
      set("image", await resizeImage(file, 720));
      setError(null);
    } catch {
      setError(t("form.badImage"));
    } finally {
      setImgBusy(false);
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(
      onSubmit({
        kind: f.kind,
        name: f.name,
        robuxPrice: Number(f.robuxPrice),
        description: f.description.trim(),
        perks: f.perks.split("\n").map((p) => p.trim()).filter(Boolean),
        robloxUrl: f.robloxUrl,
        badge: f.badge,
        color: f.color,
        active: f.active,
        featured: f.featured,
        stock: f.limited ? Number(f.stock) : null,
        image: f.image || undefined,
      }),
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="item-form-title">
      <form onSubmit={submit} noValidate className="glass-strong animate-fade-up max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl p-6 sm:rounded-3xl" data-testid="item-form">
        <div className="flex items-center justify-between">
          <h2 id="item-form-title" className="text-xl font-bold text-white">{initial ? t("form.editTitle") : t("form.addTitle")}</h2>
          <button type="button" onClick={onCancel} className="grid h-9 w-9 place-items-center rounded-lg text-zinc-400 hover:bg-white/10" aria-label={t("buy.close")}><CloseIcon /></button>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="if-kind" className="label">{t("form.type")}</label>
            <select id="if-kind" className="input" value={f.kind} onChange={(e) => set("kind", e.target.value as ItemKind)}>
              {(Object.keys(KIND_LABEL) as ItemKind[]).map((k) => <option key={k} value={k}>{t(`kind.${k}`)}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="if-price" className="label">{t("form.price")}</label>
            <input id="if-price" type="number" min="1" step="1" className="input" value={f.robuxPrice} onChange={(e) => set("robuxPrice", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <span className="label">{t("form.picture")}</span>
            <div className="flex items-center gap-3">
              <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black/40">
                {f.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={f.image} alt="" className="h-full w-full object-cover" data-testid="if-image-preview" />
                ) : (
                  <div className="grid h-full place-items-center text-xs text-zinc-500">{t("form.noPicture")}</div>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <label className="btn-ghost cursor-pointer !px-3 !py-2 !text-xs">
                  {imgBusy ? t("form.loading") : f.image ? t("form.change") : t("form.upload")}
                  <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" onChange={onPickImage} data-testid="if-image" />
                </label>
                {f.image && (
                  <button type="button" className="text-xs text-zinc-400 hover:text-red-300" onClick={() => set("image", "")}>
                    {t("form.remove")}
                  </button>
                )}
              </div>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="if-name" className="label">{t("form.name")}</label>
            <input id="if-name" className="input" value={f.name} onChange={(e) => set("name", e.target.value)} placeholder={t("form.namePh")} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="if-url" className="label">{t("form.link")}</label>
            <input id="if-url" className="input" value={f.robloxUrl} onChange={(e) => set("robloxUrl", e.target.value)} placeholder="https://www.roblox.com/game-pass/123456/VIP" />
            <p className="mt-1 text-xs text-zinc-500">{t("form.linkHelp")}</p>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="if-desc" className="label">{t("form.desc")}</label>
            <textarea id="if-desc" rows={2} className="input" value={f.description} onChange={(e) => set("description", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="if-perks" className="label">{t("form.perks")}</label>
            <textarea id="if-perks" rows={3} className="input" value={f.perks} onChange={(e) => set("perks", e.target.value)} />
          </div>
          <div>
            <label htmlFor="if-badge" className="label">{t("form.badge")}</label>
            <select id="if-badge" className="input" value={f.badge} onChange={(e) => set("badge", e.target.value as ItemBadge)}>
              {BADGES.map((b) => <option key={b || "none"} value={b}>{b ? t(`badge.${b}`) : t("form.noBadge")}</option>)}
            </select>
          </div>
          <div>
            <span className="label">{t("form.colour")}</span>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button key={c} type="button" onClick={() => set("color", c)} aria-label={`Colour ${c}`} aria-pressed={f.color === c}
                  className={`h-8 w-8 rounded-full border-2 ${f.color === c ? "border-white" : "border-transparent"}`} style={{ background: c }} />
              ))}
            </div>
          </div>
          <div className="sm:col-span-2 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <label className="flex items-center gap-2 text-sm text-zinc-200">
              <input type="checkbox" className="h-4 w-4 accent-amber-400" checked={f.limited} onChange={(e) => set("limited", e.target.checked)} data-testid="if-limited" />
              {t("form.limited")}
            </label>
            {f.limited ? (
              <div className="mt-3">
                <label htmlFor="if-stock" className="label">{t("form.units")}</label>
                <input id="if-stock" type="number" min="0" step="1" className="input" value={f.stock} onChange={(e) => set("stock", e.target.value)} />
              </div>
            ) : (
              <p className="mt-1 text-xs text-zinc-500">{t("form.unlimitedHelp")}</p>
            )}
          </div>
          <label className="flex items-center gap-2 text-sm text-zinc-300">
            <input type="checkbox" className="h-4 w-4 accent-amber-400" checked={f.active} onChange={(e) => set("active", e.target.checked)} /> {t("form.show")}
          </label>
          <label className="flex items-center gap-2 text-sm text-zinc-300">
            <input type="checkbox" className="h-4 w-4 accent-amber-400" checked={f.featured} onChange={(e) => set("featured", e.target.checked)} /> {t("form.featured")}
          </label>
        </div>
        {error && <p role="alert" className="mt-4 text-sm text-red-300">{te(error)}</p>}
        <div className="mt-6 flex gap-3">
          <button type="button" className="btn-ghost flex-1" onClick={onCancel}>{t("form.cancel")}</button>
          <button type="submit" className="btn-primary flex-1" data-testid="item-form-submit">{initial ? t("form.save") : t("form.addTitle")}</button>
        </div>
      </form>
    </div>
  );
}
