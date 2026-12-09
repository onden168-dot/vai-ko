"use client";

import { useState } from "react";
import { DEFAULT_SHOP, THEMES } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";
import type { ShopSettings, ThemeName } from "@/lib/types";

const fields: { key: keyof ShopSettings; label: string; multiline?: boolean; max: number }[] = [
  { key: "shopName", label: "Shop name", max: 32 },
  { key: "tagline", label: "Tagline (under the logo)", max: 32 },
  { key: "heroTitle", label: "Homepage title", max: 60 },
  { key: "heroHighlight", label: "Highlighted word (gradient)", max: 30 },
  { key: "heroSubtitle", label: "Homepage subtitle", multiline: true, max: 240 },
  { key: "announcement", label: "Announcement bar", max: 140 },
  { key: "gameUrl", label: "Game link (roblox.com/games/…)", max: 200 },
  { key: "groupUrl", label: "Group link (roblox.com/communities/…)", max: 200 },
  { key: "supportText", label: "Footer support text", multiline: true, max: 200 },
  { key: "footerText", label: "Footer copyright line", max: 80 },
];

/** Admin editor for shop name, homepage copy, announcement and colour theme. */
export default function ShopSettingsForm() {
  const { settings, updateSettings } = useStore();
  const [draft, setDraft] = useState<ShopSettings>(settings);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const dirty = JSON.stringify(draft) !== JSON.stringify(settings);

  function save(e: React.FormEvent) {
    e.preventDefault();
    const r = updateSettings(draft);
    setMsg(r.ok ? { ok: true, text: "Saved to your preview. Publish to make it live." } : { ok: false, text: r.error });
  }

  return (
    <form onSubmit={save} className="grid gap-6 lg:grid-cols-[1fr_380px]" data-testid="shop-settings" noValidate>
      <div className="card space-y-4 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">Shop text</h3>
        {fields.map((f) => (
          <div key={f.key}>
            <label htmlFor={`ss-${f.key}`} className="label">{f.label}</label>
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
          Show the announcement bar
        </label>
      </div>

      <div className="space-y-6">
        <div className="card p-5 sm:p-6">
          <h3 className="text-lg font-bold text-white">Colour theme</h3>
          <div className="mt-4 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Colour theme">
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
          <p className="label">Preview</p>
          <p className="text-2xl leading-tight font-black text-white">
            {draft.heroTitle}{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: `linear-gradient(90deg, ${THEMES[draft.theme].via}, ${THEMES[draft.theme].to})` }}
            >
              {draft.heroHighlight}
            </span>
          </p>
          <p className="mt-2 line-clamp-3 text-sm text-zinc-400">{draft.heroSubtitle}</p>
        </div>

        <div className="card space-y-3 p-5 sm:p-6">
          <button type="submit" className="btn-primary w-full" disabled={!dirty} data-testid="save-shop">
            {dirty ? "Save changes" : "All changes saved"}
          </button>
          <button type="button" className="btn-ghost w-full" onClick={() => setDraft({ ...DEFAULT_SHOP.settings })}>
            Restore default text
          </button>
          {msg && <p aria-live="polite" className={`text-sm ${msg.ok ? "text-emerald-300" : "text-red-300"}`}>{msg.text}</p>}
        </div>
      </div>
    </form>
  );
}
