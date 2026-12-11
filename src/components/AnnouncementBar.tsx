"use client";

import Link from "next/link";
import { ADMIN_PATH } from "@/lib/config";
import { useT } from "@/lib/i18n";
import { useStore } from "@/lib/store-context";

export default function AnnouncementBar() {
  const { settings, hasDraft } = useStore();
  const { t, pick } = useT();
  const text = pick(settings.announcement, settings.announcementKm).trim();
  return (
    <>
      {hasDraft && (
        <div className="relative z-50 bg-amber-400 px-4 py-1.5 text-center text-xs font-semibold text-black" data-testid="draft-bar">
          {t("draft.preview")}{" "}
          <Link href={ADMIN_PATH} className="underline">{t("draft.publish")}</Link>
        </div>
      )}
      {settings.showAnnouncement && text && (
        <div role="note" className="relative z-50 border-b border-amber-400/15 bg-gradient-to-r from-red-950/60 via-black/40 to-amber-950/40 px-4 py-2 text-center text-xs font-medium text-amber-100 sm:text-sm" data-testid="announcement">
          {text}
        </div>
      )}
    </>
  );
}
