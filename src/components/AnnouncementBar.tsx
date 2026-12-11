"use client";

import Link from "next/link";
import { ADMIN_PATH } from "@/lib/config";
import { useStore } from "@/lib/store-context";

export default function AnnouncementBar() {
  const { settings, hasDraft } = useStore();
  return (
    <>
      {hasDraft && (
        <div className="relative z-50 bg-amber-400 px-4 py-1.5 text-center text-xs font-semibold text-black" data-testid="draft-bar">
          Preview of unpublished changes — only you can see this.{" "}
          <Link href={ADMIN_PATH} className="underline">Publish in Studio</Link>
        </div>
      )}
      {settings.showAnnouncement && settings.announcement.trim() && (
        <div role="note" className="relative z-50 border-b border-white/5 bg-black/40 px-4 py-2 text-center text-xs font-medium text-zinc-200 sm:text-sm" data-testid="announcement">
          {settings.announcement}
        </div>
      )}
    </>
  );
}
