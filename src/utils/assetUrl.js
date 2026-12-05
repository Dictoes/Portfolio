/**
 * Resolves a public/ asset path relative to Vite's BASE_URL so both root ("/")
 * and subpath deployments (e.g. GitHub Pages "/Portfolio/") resolve cleanly.
 */
export function assetUrl(relativePath) {
  if (!relativePath) return "";
  const base =
    (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.BASE_URL) || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  return `${normalizedBase}${String(relativePath).replace(/^\/+/, "")}`;
}
