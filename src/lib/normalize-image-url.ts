/** Local static paths must start with `/`. Supabase Storage returns full URLs. */
export function normalizeImageUrl(raw: string | undefined | null): string {
  const s = (raw ?? "").trim();
  if (!s) return "/placeholder-image.svg";
  if (s.startsWith("http://") || s.startsWith("https://") || s.startsWith("/")) return s;
  return `/${s.replace(/^\/+/, "")}`;
}
