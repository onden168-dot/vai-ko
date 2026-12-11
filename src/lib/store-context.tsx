"use client";

/**
 * Shop state.
 *
 * Visitors always see the published shop (DEFAULT_SHOP in shop-data.ts).
 * The admin edits a draft kept in their own browser and previews it live;
 * "Publish" produces JSON that goes into shop-data.ts and is redeployed.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { ADMIN_PASSWORD_HASH, DRAFT_KEY, SESSION_KEY } from "./config";
import { hashPassword, uid } from "./format";
import { DEFAULT_SHOP, isRobloxUrl, isSafeImage } from "./shop-data";
import type { ItemInput, ShopData, ShopItem, ShopSettings } from "./types";

type Result<T = undefined> = { ok: true; data?: T } | { ok: false; error: string };

interface StoreContextValue {
  ready: boolean;
  isAdmin: boolean;
  /** True when the admin is looking at unpublished changes. */
  hasDraft: boolean;
  settings: ShopSettings;
  items: ShopItem[];
  getItem: (id: string) => ShopItem | undefined;
  login: (password: string) => Promise<Result>;
  logout: () => void;
  updateSettings: (patch: Partial<ShopSettings>) => Result;
  createItem: (input: ItemInput) => Result<string>;
  updateItem: (id: string, input: Partial<ItemInput>) => Result;
  deleteItem: (id: string) => Result;
  moveItem: (id: string, dir: -1 | 1) => void;
  setStock: (id: string, stock: number | null) => Result;
  discardDraft: () => void;
  exportJson: () => string;
  importJson: (json: string) => Result;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function clone(d: ShopData): ShopData {
  return JSON.parse(JSON.stringify(d)) as ShopData;
}

/** Older saved data has no stock field: treat it as unlimited. */
function normalize(d: ShopData): ShopData {
  return {
    ...d,
    settings: { ...DEFAULT_SHOP.settings, ...d.settings },
    items: d.items.map((i) => ({ ...i, stock: i.stock === undefined ? null : i.stock })),
  };
}

function isShopData(v: unknown): v is ShopData {
  if (!v || typeof v !== "object") return false;
  const d = v as Record<string, unknown>;
  return d.version === 1 && Array.isArray(d.items) && !!d.settings && typeof d.settings === "object";
}

function validateItem(input: Partial<ItemInput>): string | null {
  if (input.name !== undefined && input.name.trim().length < 2) return "Name must be at least 2 characters.";
  if (input.robuxPrice !== undefined && (!Number.isInteger(input.robuxPrice) || input.robuxPrice < 1))
    return "Robux price must be a whole number, 1 or more.";
  if (input.robloxUrl !== undefined && input.robloxUrl.trim() !== "" && !isRobloxUrl(input.robloxUrl))
    return "The link must be a https://www.roblox.com/... Game Pass or item link.";
  if (input.image !== undefined && input.image !== "" && !isSafeImage(input.image))
    return "The picture must be an uploaded image (PNG, JPG, WebP or GIF).";
  if (input.image && input.image.length > 450_000) return "The picture is too large. Try a smaller image.";
  if (input.stock !== undefined && input.stock !== null && (!Number.isInteger(input.stock) || input.stock < 0))
    return "Stock must be a whole number, 0 or more (or unlimited).";
  return null;
}

function validateSettings(s: Partial<ShopSettings>): string | null {
  if (s.shopName !== undefined && s.shopName.trim().length < 2) return "Shop name is too short.";
  for (const k of ["gameUrl", "groupUrl"] as const) {
    const v = s[k];
    if (v !== undefined && v.trim() !== "" && !isRobloxUrl(v)) return "Game and group links must be roblox.com links.";
  }
  return null;
}

function readLocal(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function writeLocal(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable: editing still works for this visit */
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [draft, setDraft] = useState<ShopData | null>(null);
  const isAdminRef = useRef(false);
  isAdminRef.current = isAdmin;

  useEffect(() => {
    const admin = readLocal(SESSION_KEY) === ADMIN_PASSWORD_HASH;
    setIsAdmin(admin);
    if (admin) {
      const raw = readLocal(DRAFT_KEY);
      if (raw) {
        try {
          const parsed: unknown = JSON.parse(raw);
          if (isShopData(parsed)) setDraft(normalize(parsed));
        } catch {
          /* ignore broken draft */
        }
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !isAdmin) return;
    writeLocal(DRAFT_KEY, draft ? JSON.stringify(draft) : null);
  }, [draft, ready, isAdmin]);

  const shown: ShopData = isAdmin && draft ? draft : DEFAULT_SHOP;
  const visibleItems = useMemo(() => shown.items, [shown.items]);

  const edit = useCallback((fn: (d: ShopData) => ShopData) => {
    setDraft((prev) => fn(prev ? prev : clone(DEFAULT_SHOP)));
  }, []);

  const guard = (): Result | null => (isAdminRef.current ? null : { ok: false, error: "Admin access required." });

  const getItem = useCallback((id: string) => visibleItems.find((i) => i.id === id), [visibleItems]);

  const login = useCallback(async (password: string): Promise<Result> => {
    const h = await hashPassword(password);
    if (h !== ADMIN_PASSWORD_HASH) return { ok: false, error: "Wrong password." };
    writeLocal(SESSION_KEY, h);
    // Pick up a draft saved in an earlier session before the save effect runs, so it is never wiped.
    const raw = readLocal(DRAFT_KEY);
    if (raw) {
      try {
        const parsed: unknown = JSON.parse(raw);
        if (isShopData(parsed)) setDraft(normalize(parsed));
      } catch {
        /* ignore broken draft */
      }
    }
    setIsAdmin(true);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    writeLocal(SESSION_KEY, null);
    setIsAdmin(false);
  }, []);

  const updateSettings = useCallback(
    (patch: Partial<ShopSettings>): Result => {
      const g = guard();
      if (g) return g;
      const err = validateSettings(patch);
      if (err) return { ok: false, error: err };
      edit((d) => ({ ...d, settings: { ...d.settings, ...patch } }));
      return { ok: true };
    },
    [edit],
  );

  const createItem = useCallback(
    (input: ItemInput): Result<string> => {
      const g = guard();
      if (g) return g;
      const err = validateItem(input);
      if (err) return { ok: false, error: err };
      const now = new Date().toISOString();
      const id = uid(input.kind);
      const item: ShopItem = { ...input, name: input.name.trim(), robloxUrl: input.robloxUrl.trim(), id, createdAt: now, updatedAt: now };
      edit((d) => ({ ...d, items: [...d.items, item] }));
      return { ok: true, data: id };
    },
    [edit],
  );

  const updateItem = useCallback(
    (id: string, input: Partial<ItemInput>): Result => {
      const g = guard();
      if (g) return g;
      const err = validateItem(input);
      if (err) return { ok: false, error: err };
      const now = new Date().toISOString();
      edit((d) => ({
        ...d,
        items: d.items.map((i) =>
          i.id === id ? { ...i, ...input, robloxUrl: (input.robloxUrl ?? i.robloxUrl).trim(), updatedAt: now } : i,
        ),
      }));
      return { ok: true };
    },
    [edit],
  );

  const deleteItem = useCallback(
    (id: string): Result => {
      const g = guard();
      if (g) return g;
      edit((d) => ({ ...d, items: d.items.filter((i) => i.id !== id) }));
      return { ok: true };
    },
    [edit],
  );

  const moveItem = useCallback(
    (id: string, dir: -1 | 1) => {
      if (!isAdminRef.current) return;
      edit((d) => {
        const idx = d.items.findIndex((i) => i.id === id);
        const to = idx + dir;
        if (idx < 0 || to < 0 || to >= d.items.length) return d;
        const items = [...d.items];
        [items[idx], items[to]] = [items[to], items[idx]];
        return { ...d, items };
      });
    },
    [edit],
  );

  const setStock = useCallback(
    (id: string, stock: number | null): Result => {
      const g = guard();
      if (g) return g;
      const err = validateItem({ stock });
      if (err) return { ok: false, error: err };
      const now = new Date().toISOString();
      edit((d) => ({ ...d, items: d.items.map((i) => (i.id === id ? { ...i, stock, updatedAt: now } : i)) }));
      return { ok: true };
    },
    [edit],
  );

  const discardDraft = useCallback(() => setDraft(null), []);

  const exportJson = useCallback(() => JSON.stringify(shown, null, 2), [shown]);

  const importJson = useCallback((json: string): Result => {
    if (!isAdminRef.current) return { ok: false, error: "Admin access required." };
    try {
      const parsed: unknown = JSON.parse(json);
      if (!isShopData(parsed)) return { ok: false, error: "This is not VAI KO shop data." };
      for (const i of parsed.items) {
        const err = validateItem(i);
        if (err) return { ok: false, error: `${i.name}: ${err}` };
      }
      setDraft(normalize(parsed));
      return { ok: true };
    } catch {
      return { ok: false, error: "Could not read that JSON." };
    }
  }, []);

  const value: StoreContextValue = {
    ready,
    isAdmin,
    hasDraft: isAdmin && draft !== null,
    settings: shown.settings,
    items: visibleItems,
    getItem,
    login,
    logout,
    updateSettings,
    createItem,
    updateItem,
    deleteItem,
    moveItem,
    setStock,
    discardDraft,
    exportJson,
    importJson,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
