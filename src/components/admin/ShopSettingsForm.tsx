"use client";

import { useState } from "react";
import { type TKey, useT } from "@/lib/i18n";
import { DEFAULT_SHOP, THEMES } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";
import type { ShopSettings, ThemeName } from "@/lib/types";

type TextKey = Exclude<keyof ShopSettings, "showAnnouncement" | "theme">;
const fields: { key: TextKey; multiline?: boolean; max: number }[] = [
  { key: "shopName", max: 32 },
  { key: "tagline", max: 32 },
  { key: "heroTitle", max: 60 },
  { key: "heroTitleKm", max: 80 },
  { key: "heroHighlight", max: 30 },
  { key: "heroSubtitle", multiline: true, max: 240 },
  { key: "heroSubtitleKm", multiline: true, max: 320 },
  { key: "announcement", max: 140 },
  { key: "announcementKm", max: 180 },
  { key: "gameUrl", max: 200 },
  { key: "groupUrl", max: 200 },
  { key: "supportText", multiline: true, max: 200 },
  { key: "supportTextKm", multiline: true, max: 260 },
  { key: "footerText", max: 80 },
];

/** Admin editor for shop name, homepage copy, announcement and colour theme. */
export default function ShopSettingsForm() {
  const { settings, updateSettings } = useStore();
  const [draft, setDraft] = useState<ShopSettings>(settings);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const { t, te, pick } = useT();
  const dirty = JSON.stringify(draft) !== JSON.stringify(settings);

  function save(e: React.FormEvent) {
    e.preventDefault();
    const r = updateSettings(draft);
    setMsg(r.ok ? { ok: true, text: t("ss.saved") } : { ok: false, text: te(r.error) });
  }

  return (
    <form onSubmit={save} className="grid gap-6 lg:grid-cols-[1fr_380px]" data-testid="shop-settings" noValidate>
      <div className="card space-y-4 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">{t("ss.text")}</h3>
        {fields.map((f) => (
          <div key={f.key}>
            <label htmlFor={`ss-${f.key}`} className="label">{t(`ss.${f.key}` as TKey)}</label>
            {f.multiline ? (
              <textarea
                id={`ss-${f.key}`}
                rows={3}
                maxLength={f.max}
                className="input"
                value={String(draft[f.key])}
                onChange={(e) => setDraft((d) => ({ ...d, [f.key]: e.target.value }))}
              />
            ) : (
              <input
                id={`ss-${f.key}`}
                maxLength={f.max}
                className="input"
                value={String(draft[f.key])}
                onChange={(e) => setDraft((d) => ({ ...d, [f.key]: e.target.value }))}
              />
            )}
          </div>
        ))}
        <label className="flex items-center gap-2 text-sm text-zinc-300">
          <input
            type="checkbox"
            className="h-4 w-4 accent-amber-400"
            checked={draft.showAnnouncement}
            onChange={(e) => setDraft((d) => ({ ...d, showAnnouncement: e.target.checked }))}
          />
          {t("ss.showAnn")}
        </label>
      </div>

      <div className="space-y-6">
        <div className="card p-5 sm:p-6">
          <h3 className="text-lg font-bold text-white">{t("ss.theme")}</h3>
          <div className="mt-4 grid grid-cols-2 gap-3" role="radiogroup" aria-label={t("ss.theme")}>
            {(Object.keys(THEMES) as ThemeName[]).map((t) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={draft.theme === t}
                data-testid={`theme-${t}`}
                onClick={() => setDraft((d) => ({ ...d, theme: t }))}
                className={`rounded-xl border p-2 text-left transition ${
                  draft.theme === t ? "border-white/60 bg-white/10" : "border-white/10 hover:border-white/30"
                }`}
              >
                <span
                  className="block h-10 rounded-lg"
                  style={{ background: `linear-gradient(135deg, ${THEMES[t].from}, ${THEMES[t].via}, ${THEMES[t].to})` }}
                />
                <span className="mt-2 block text-xs text-zinc-300">{THEMES[t].label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="card p-5 sm:p-6">
          <p className="label">{t("ss.preview")}</p>
          <p className="text-2xl leading-tight font-black text-white">
            {pick(draft.heroTitle, draft.heroTitleKm)}{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: `linear-gradient(90deg, ${THEMES[draft.theme].via}, ${THEMES[draft.theme].to})` }}
            >
              {draft.heroHighlight}
            </span>
          </p>
          <p className="mt-2 line-clamp-3 text-sm text-zinc-400">{pick(draft.heroSubtitle, draft.heroSubtitleKm)}</p>
        </div>

        <div className="card space-y-3 p-5 sm:p-6">
          <button type="submit" className="btn-primary w-full" disabled={!dirty} data-testid="save-shop">
            {dirty ? t("ss.save") : t("ss.allSaved")}
          </button>
          <button type="button" className="btn-ghost w-full" onClick={() => setDraft({ ...DEFAULT_SHOP.settings })}>
            {t("ss.restore")}
          </button>
          {msg && <p aria-live="polite" className={`text-sm ${msg.ok ? "text-emerald-300" : "text-red-300"}`}>{msg.text}</p>}
        </div>
      </div>
    </form>
  );
}
