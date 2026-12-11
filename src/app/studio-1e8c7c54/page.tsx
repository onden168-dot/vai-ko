"use client";

import { useState } from "react";
import ItemForm from "@/components/admin/ItemForm";
import PublishPanel from "@/components/admin/PublishPanel";
import ShopSettingsForm from "@/components/admin/ShopSettingsForm";
import StockPanel from "@/components/admin/StockPanel";
import { ChartIcon, EditIcon, GiftIcon, PlusIcon, ShieldIcon, TrashIcon } from "@/components/Icons";
import ItemArt from "@/components/ItemArt";
import { Container, PageHeader } from "@/components/PageShell";
import RequireAdmin from "@/components/RequireAuth";
import { formatRobux } from "@/lib/format";
import { type TKey, useT } from "@/lib/i18n";
import { isRobloxUrl } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";
import type { ShopItem } from "@/lib/types";

type Tab = "items" | "stock" | "shop" | "publish";

function ItemsTab() {
  const { items, createItem, updateItem, deleteItem, moveItem } = useStore();
  const [editing, setEditing] = useState<ShopItem | "new" | null>(null);
  const [confirm, setConfirm] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const { t } = useT();
  const flash = (t: string) => { setMsg(t); window.setTimeout(() => setMsg(null), 2200); };
  const missing = items.filter((i) => i.active && !isRobloxUrl(i.robloxUrl)).length;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-zinc-400">
          {t("items.count", { n: items.length })}{missing > 0 && <span className="text-amber-300">{t("items.needLink", { n: missing })}</span>}
        </p>
        <button type="button" className="btn-primary" onClick={() => setEditing("new")} data-testid="add-item">
          <PlusIcon width={18} height={18} /> {t("items.add")}
        </button>
      </div>
      {msg && <p aria-live="polite" className="mb-3 text-sm text-emerald-300">{msg}</p>}
      {items.length === 0 && (
        <div className="card edge-pulse mb-4 p-8 text-center" data-testid="admin-empty">
          <p className="text-lg font-bold text-white">{t("items.emptyTitle")}</p>
          <p className="mt-1 text-sm text-zinc-400">{t("items.emptyBody")}</p>
        </div>
      )}
      <ul className="space-y-3" data-testid="admin-items">
        {items.map((i, idx) => (
          <li key={i.id} className="card flex flex-wrap items-center gap-4 p-3">
            <div className="w-20 shrink-0"><ItemArt kind={i.kind} color={i.color} image={i.image} alt={i.name} size="xs" /></div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-white">{i.name} {!i.active && <span className="text-xs text-zinc-500">{t("items.hidden")}</span>}</p>
              <p className="text-sm text-zinc-400">
                {t(`kind.${i.kind}`)} · {formatRobux(i.robuxPrice)} · {i.stock === null ? t("items.unlimited") : t("items.inStock", { n: i.stock })}
              </p>
              <p className={`truncate text-xs ${isRobloxUrl(i.robloxUrl) ? "text-emerald-300" : "text-amber-300"}`}>
                {isRobloxUrl(i.robloxUrl) ? i.robloxUrl : t("items.noLink")}
              </p>
            </div>
            <div className="flex gap-1.5">
              <button type="button" className="btn-ghost !px-3 !py-2" onClick={() => moveItem(i.id, -1)} disabled={idx === 0} aria-label={t("items.up", { name: i.name })}>↑</button>
              <button type="button" className="btn-ghost !px-3 !py-2" onClick={() => moveItem(i.id, 1)} disabled={idx === items.length - 1} aria-label={t("items.down", { name: i.name })}>↓</button>
              <button type="button" className="btn-ghost !px-3 !py-2" onClick={() => setEditing(i)} aria-label={t("items.edit", { name: i.name })}><EditIcon width={16} height={16} /></button>
              {confirm === i.id ? (
                <button type="button" className="btn-danger !py-2" onClick={() => { deleteItem(i.id); setConfirm(null); flash(t("items.deleted")); }}>{t("items.confirm")}</button>
              ) : (
                <button type="button" className="btn-ghost !px-3 !py-2" onClick={() => setConfirm(i.id)} aria-label={t("items.delete", { name: i.name })}><TrashIcon width={16} height={16} /></button>
              )}
            </div>
          </li>
        ))}
      </ul>
      {editing && (
        <ItemForm
          initial={editing === "new" ? null : editing}
          onCancel={() => setEditing(null)}
          onSubmit={(input) => {
            const r = editing === "new" ? createItem(input) : updateItem(editing.id, input);
            if (!r.ok) return r.error;
            flash(editing === "new" ? t("items.added") : t("items.saved"));
            setEditing(null);
            return null;
          }}
        />
      )}
    </div>
  );
}

const TABS: { id: Tab; label: TKey; icon: typeof GiftIcon }[] = [
  { id: "items", label: "studio.tab.items", icon: GiftIcon },
  { id: "stock", label: "studio.tab.stock", icon: ChartIcon },
  { id: "shop", label: "studio.tab.shop", icon: EditIcon },
  { id: "publish", label: "studio.tab.publish", icon: ShieldIcon },
];

function Admin() {
  const [tab, setTab] = useState<Tab>("items");
  const { t } = useT();
  return (
    <Container>
      <PageHeader eyebrow={t("studio.eyebrow")} title={t("studio.title")} subtitle={t("studio.subtitle")} />
      <div className="mb-6 flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label={t("studio.sections")}>
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} data-testid={`admin-tab-${id}`} onClick={() => setTab(id)}
            className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${tab === id ? "bg-brand-gradient text-white" : "glass text-zinc-300 hover:bg-white/10"}`}>
            <Icon width={16} height={16} /> {t(label)}
          </button>
        ))}
      </div>
      <div key={tab} className="animate-fade-up">
        {tab === "items" && <ItemsTab />}
        {tab === "stock" && <StockPanel />}
        {tab === "shop" && <ShopSettingsForm />}
        {tab === "publish" && <PublishPanel />}
      </div>
    </Container>
  );
}

export default function AdminPage() {
  return (
    <RequireAdmin>
      <Admin />
    </RequireAdmin>
  );
}
