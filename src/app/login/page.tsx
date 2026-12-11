import { notFound } from "next/navigation";

// Old public address. The editor now lives at an unlisted path (ADMIN_PATH in src/lib/config.ts).
export default function Gone() {
  notFound();
}
