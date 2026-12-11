"use client";

import { useState } from "react";
import { useT } from "@/lib/i18n";
import { useStore } from "@/lib/store-context";
import Logo from "./Logo";
import { Loading } from "./PageShell";

/** Shows children only to a signed-in admin; otherwise an inline sign-in form. */
export default function RequireAdmin({ children }: { children: React.ReactNode }) {
  const { ready, isAdmin, login } = useStore();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const { t, te } = useT();

  if (!ready) return <Loading />;
  if (isAdmin) return <>{children}</>;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const r = await login(password);
    setBusy(false);
    if (!r.ok) setError(r.error);
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center px-4 py-12">
      <form onSubmit={onSubmit} className="card animate-fade-up space-y-5 p-6 sm:p-8" data-testid="auth-required">
        <div className="flex justify-center"><Logo /></div>
        <h1 className="text-center text-xl font-bold text-white">{t("auth.title")}</h1>
        <div>
          <label htmlFor="password" className="label">{t("auth.password")}</label>
          <input id="password" type="password" autoComplete="current-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p role="alert" className="text-sm text-red-300">{te(error)}</p>}
        <button type="submit" className="btn-primary btn-shine w-full" disabled={busy || !password} data-testid="auth-submit">
          {busy ? t("auth.checking") : t("auth.signin")}
        </button>
      </form>
    </div>
  );
}
