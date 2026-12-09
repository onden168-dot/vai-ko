"use client";

import { useState } from "react";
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

  async function copy() {
    try {
      await navigator.clipboard.writeText(json);
      setMsg({ ok: true, text: "Copied! Send it to Claude, or paste it into shop-data.ts on GitHub." });
    } catch {
      setMsg({ ok: false, text: "Copy was blocked — select the text below and copy it manually." });
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2" data-testid="publish-panel">
      <section className="card space-y-4 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">Publish your changes</h3>
        <p className="text-sm leading-relaxed text-zinc-400">
          {hasDraft
            ? "You have unpublished changes. Visitors still see the old shop until you publish."
            : "No unpublished changes — visitors see exactly what you see."}
        </p>
        <ol className="list-decimal space-y-1.5 pl-5 text-sm text-zinc-300">
          <li>Tap <strong>Copy shop data</strong>.</li>
          <li>Send it to Claude (“publish this”), or paste it over <code className="text-amber-200">DEFAULT_SHOP</code> in <code className="text-amber-200">src/lib/shop-data.ts</code> on GitHub.</li>
          <li>The site rebuilds and goes live in about a minute.</li>
        </ol>
        <button type="button" className="btn-primary w-full" onClick={copy} data-testid="copy-json">Copy shop data</button>
        {msg && <p aria-live="polite" className={`text-sm ${msg.ok ? "text-emerald-300" : "text-amber-300"}`}>{msg.text}</p>}
        <textarea readOnly aria-label="Shop data JSON" className="input h-48 font-mono !text-xs" value={json} data-testid="json-out" />
      </section>
      <section className="card space-y-4 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">Load shop data</h3>
        <p className="text-sm text-zinc-400">Paste shop data to continue editing it here.</p>
        <textarea aria-label="Paste shop data" className="input h-40 font-mono !text-xs" value={paste} onChange={(e) => setPaste(e.target.value)} />
        <button
          type="button"
          className="btn-ghost w-full"
          disabled={!paste.trim()}
          onClick={() => {
            const r = importJson(paste);
            setMsg(r.ok ? { ok: true, text: "Loaded into your preview." } : { ok: false, text: r.error });
          }}
        >
          Load into preview
        </button>
        {hasDraft &&
          (confirmDiscard ? (
            <div className="flex gap-2">
              <button type="button" className="btn-danger flex-1" onClick={() => { discardDraft(); setConfirmDiscard(false); }}>Yes, discard</button>
              <button type="button" className="btn-ghost flex-1" onClick={() => setConfirmDiscard(false)}>Cancel</button>
            </div>
          ) : (
            <button type="button" className="btn-danger w-full" onClick={() => setConfirmDiscard(true)} data-testid="discard">
              Discard unpublished changes
            </button>
          ))}
      </section>
    </div>
  );
}
