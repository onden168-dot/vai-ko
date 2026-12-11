"use client";

import { useState } from "react";
import { useT } from "@/lib/i18n";
import { useStore } from "@/lib/store-context";

/**
 * A static site can't save to a server, so publishing = copying this JSON into
 * src/lib/shop-data.ts (DEFAULT_SHOP) and redeploying. Claude can do that commit.
 */
export default function PublishPanel() {
  const { exportJson, importJson, discardDraft, hasDraft } = useStore();
  const json = exportJson();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [paste, setPaste] = useState("");
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const { t, te } = useT();

  async function copy() {
    try {
      await navigator.clipboard.writeText(json);
      setMsg({ ok: true, text: t("pub.copied") });
    } catch {
      setMsg({ ok: false, text: t("pub.blocked") });
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2" data-testid="publish-panel">
      <section className="card space-y-4 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">{t("pub.title")}</h3>
        <p className="text-sm leading-relaxed text-zinc-400">
          {hasDraft ? t("pub.hasDraft") : t("pub.noDraft")}
        </p>
        <ol className="list-decimal space-y-1.5 pl-5 text-sm text-zinc-300">
          <li>{t("pub.step1")}</li>
          <li>{t("pub.step2")}</li>
          <li>{t("pub.step3")}</li>
        </ol>
        <button type="button" className="btn-primary w-full" onClick={copy} data-testid="copy-json">{t("pub.copy")}</button>
        {msg && <p aria-live="polite" className={`text-sm ${msg.ok ? "text-emerald-300" : "text-amber-300"}`}>{msg.text}</p>}
        <textarea readOnly aria-label={t("pub.json")} className="input h-48 font-mono !text-xs" value={json} data-testid="json-out" />
      </section>
      <section className="card space-y-4 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">{t("pub.loadTitle")}</h3>
        <p className="text-sm text-zinc-400">{t("pub.loadBody")}</p>
        <textarea aria-label={t("pub.paste")} className="input h-40 font-mono !text-xs" value={paste} onChange={(e) => setPaste(e.target.value)} />
        <button
          type="button"
          className="btn-ghost w-full"
          disabled={!paste.trim()}
          onClick={() => {
            const r = importJson(paste);
            setMsg(r.ok ? { ok: true, text: t("pub.loaded") } : { ok: false, text: te(r.error) });
          }}
        >
          {t("pub.load")}
        </button>
        {hasDraft &&
          (confirmDiscard ? (
            <div className="flex gap-2">
              <button type="button" className="btn-danger flex-1" onClick={() => { discardDraft(); setConfirmDiscard(false); }}>{t("pub.yesDiscard")}</button>
              <button type="button" className="btn-ghost flex-1" onClick={() => setConfirmDiscard(false)}>{t("pub.cancel")}</button>
            </div>
          ) : (
            <button type="button" className="btn-danger w-full" onClick={() => setConfirmDiscard(true)} data-testid="discard">
              {t("pub.discard")}
            </button>
          ))}
      </section>
    </div>
  );
}
