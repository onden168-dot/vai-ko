"use client";

import Link from "next/link";
import { useStore } from "@/lib/store-context";
import { Loading } from "./PageShell";

/** Shows children only to a signed-in admin. */
export default function RequireAdmin({ children }: { children: React.ReactNode }) {
  const { ready, isAdmin } = useStore();
  if (!ready) return <Loading />;
  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <div className="card p-8" data-testid="auth-required">
          <h1 className="text-2xl font-bold text-white">Admin only</h1>
          <p className="mt-2 text-zinc-400">Sign in with the admin password to edit the shop.</p>
          <Link href="/login" className="btn-primary mt-6">Admin sign in</Link>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}
