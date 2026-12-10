export const WRITING_TYPES = ["story", "article", "journal", "poem", "essay"] as const;
export function plainText(html: string) { return html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim(); }
export function readingTime(html: string) { return Math.max(1, Math.ceil(plainText(html).split(/\s+/).filter(Boolean).length / 200)); }
export function makeSlug(title: string) {
  const base = title.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 80) || "writing";
  return `${base}-${Math.random().toString(36).slice(2, 8)}`;
}
