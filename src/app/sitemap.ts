import type { MetadataRoute } from "next";
import { locales, localeMeta } from "@/lib/i18n/config";
import { site } from "@/lib/data/site";

const paths = ["", "about", "services", "portfolio", "certifications", "faq", "contact", "privacy", "terms", "accessibility"];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const entries: MetadataRoute.Sitemap = [];
  for (const path of paths) {
    for (const locale of locales) {
      const suffix = path ? `/${path}` : "";
      const url = `${base}/${locale}${suffix}`;
      const languages: Record<string, string> = {};
      for (const l of locales) languages[localeMeta[l].hreflang] = `${base}/${l}${suffix}`;
      languages["x-default"] = `${base}/${locales[0]}${suffix}`;
      entries.push({ url, lastModified: new Date(), changeFrequency: path === "" ? "weekly" : "monthly", priority: path === "" ? 1 : 0.7, alternates: { languages } });
    }
  }
  return entries;
}
