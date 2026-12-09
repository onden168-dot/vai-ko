"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { Loading } from "@/components/PageShell";
import { useStore } from "@/lib/store-context";

export default function AdminLoginPage() {
  const router = useRouter();
  const { ready, isAdmin, login } = useStore();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (ready && isAdmin) router.replace("/admin");
  }, [ready, isAdmin, router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const r = await login(password);
    setBusy(false);
    if (!r.ok) setError(r.error);
  }

  if (!ready) return <Loading />;
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center px-4 py-12">
      <form onSubmit={onSubmit} className="card animate-fade-up space-y-5 p-6 sm:p-8">
        <div className="flex justify-center"><Logo /></div>
        <h1 className="text-center text-xl font-bold text-white">Admin sign in</h1>
        <div>
          <label htmlFor="password" className="label">Admin password</label>
          <input id="password" type="password" autoComplete="current-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
        <button type="submit" className="btn-primary w-full" disabled={busy || !password} data-testid="auth-submit">
          {busy ? "Checking…" : "Sign in"}
        </button>
        <p className="text-center text-xs text-zinc-500">Shoppers don’t need an account — buying happens on Roblox.</p>
      </form>
    </div>
  );
}
