import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { models } from "@/data/models";

/** ריק עד לקבלת הדומיין הסופי. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return ["", ...models.map((m) => `/models/${m.slug}`)].map((path) => ({ url: siteUrl + path }));
}
