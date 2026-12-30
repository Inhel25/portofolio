const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://inahelan.vercel.app";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
