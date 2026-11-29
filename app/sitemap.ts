import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((l) => ({
    url: `${siteUrl}/${l}`,
    changeFrequency: "weekly",
    priority: 1,
    alternates: { languages: Object.fromEntries(routing.locales.map((x) => [x, `${siteUrl}/${x}`])) },
  }));
}
