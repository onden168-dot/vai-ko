export function formatRobux(value: number): string {
  return `${Math.max(0, Math.round(value)).toLocaleString("en-US")} Robux`;
}

export function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(`vaiko-admin:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
