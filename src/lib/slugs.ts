// URL slug for a product, derived from its title.
// "Stone Breaker (Chanka Piedra)" → "stone-breaker-chanka-piedra"
export function productSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
