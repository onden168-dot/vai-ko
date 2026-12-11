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
import { isRobloxUrl, KIND_LABEL } from "@/lib/shop-data";
import { useStore } from "@/lib/store-context";
import type { ShopItem } from "@/lib/types";

type Tab = "items" | "stock" | "shop" | "publish";

function ItemsTab() {
  const { items, createItem, updateItem, deleteItem, moveItem } = useStore();
  const [editing, setEditing] = useState<ShopItem | "new" | null>(null);
  const [confirm, setConfirm] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const flash = (t: string) => { setMsg(t); window.setTimeout(() => setMsg(null), 2200); };
  const missing = items.filter((i) => i.active && !isRobloxUrl(i.robloxUrl)).length;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-zinc-400">
          {items.length} items{missing > 0 && <span className="text-amber-300"> · {missing} still need a Roblox link</span>}
        </p>
        <button type="button" className="btn-primary" onClick={() => setEditing("new")} data-testid="add-item">
          <PlusIcon width={18} height={18} /> Add item
        </button>
      </div>
      {msg && <p aria-live="polite" className="mb-3 text-sm text-emerald-300">{msg}</p>}
      {items.length === 0 && (
        <div className="card edge-pulse mb-4 p-8 text-center" data-testid="admin-empty">
          <p className="text-lg font-bold text-white">Your shop is empty</p>
          <p className="mt-1 text-sm text-zinc-400">Tap “Add item” to add your first item, price, picture and stock.</p>
        </div>
      )}
      <ul className="space-y-3" data-testid="admin-items">
        {items.map((i, idx) => (
          <li key={i.id} className="card flex flex-wrap items-center gap-4 p-3">
            <div className="w-20 shrink-0"><ItemArt kind={i.kind} color={i.color} image={i.image} alt={i.name} size="xs" /></div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-white">{i.name} {!i.active && <span className="text-xs text-zinc-500">(hidden)</span>}</p>
              <p className="text-sm text-zinc-400">
                {KIND_LABEL[i.kind]} · {formatRobux(i.robuxPrice)} · {i.stock === null ? "Unlimited" : `${i.stock} in stock`}
              </p>
              <p className={`truncate text-xs ${isRobloxUrl(i.robloxUrl) ? "text-emerald-300" : "text-amber-300"}`}>
                {isRobloxUrl(i.robloxUrl) ? i.robloxUrl : "No Roblox link yet — shows “Coming soon”"}
              </p>
            </div>
            <div className="flex gap-1.5">
              <button type="button" className="btn-ghost !px-3 !py-2" onClick={() => moveItem(i.id, -1)} disabled={idx === 0} aria-label={`Move ${i.name} up`}>↑</button>
              <button type="button" className="btn-ghost !px-3 !py-2" onClick={() => moveItem(i.id, 1)} disabled={idx === items.length - 1} aria-label={`Move ${i.name} down`}>↓</button>
              <button type="button" className="btn-ghost !px-3 !py-2" onClick={() => setEditing(i)} aria-label={`Edit ${i.name}`}><EditIcon width={16} height={16} /></button>
              {confirm === i.id ? (
                <button type="button" className="btn-danger !py-2" onClick={() => { deleteItem(i.id); setConfirm(null); flash("Item deleted"); }}>Confirm</button>
              ) : (
                <button type="button" className="btn-ghost !px-3 !py-2" onClick={() => setConfirm(i.id)} aria-label={`Delete ${i.name}`}><TrashIcon width={16} height={16} /></button>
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
            flash(editing === "new" ? "Item added" : "Item saved");
            setEditing(null);
            return null;
          }}
        />
      )}
    </div>
  );
}

const TABS: { id: Tab; label: string; icon: typeof GiftIcon }[] = [
  { id: "items", label: "Items", icon: GiftIcon },
  { id: "stock", label: "Stock", icon: ChartIcon },
  { id: "shop", label: "Edit shop", icon: EditIcon },
  { id: "publish", label: "Publish", icon: ShieldIcon },
];

function Admin() {
  const [tab, setTab] = useState<Tab>("items");
  return (
    <Container>
      <PageHeader eyebrow="Admin" title="Studio" subtitle="Add items, pictures, prices, stock and Roblox links, and style the shop. Changes show here first; publish to go live." />
      <div className="mb-6 flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Admin sections">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} data-testid={`admin-tab-${id}`} onClick={() => setTab(id)}
            className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${tab === id ? "bg-brand-gradient text-white" : "glass text-zinc-300 hover:bg-white/10"}`}>
            <Icon width={16} height={16} /> {label}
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
