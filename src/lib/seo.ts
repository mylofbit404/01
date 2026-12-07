import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";
import { locales, defaultLocale, localeMeta } from "@/lib/i18n/config";
import { site } from "@/lib/data/site";
import { getDictionary } from "@/lib/i18n/dictionaries";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${site.url.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

export function localePath(locale: Locale, path = ""): string {
  const suffix = path ? `/${path.replace(/^\//, "").replace(/\/$/, "")}` : "";
  return `/${locale}${suffix}`;
}

export function languageAlternates(_locale: Locale, path = ""): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeMeta[l].hreflang] = absoluteUrl(localePath(l, path));
  languages["x-default"] = absoluteUrl(localePath(defaultLocale, path));
  return languages;
}

interface PageSeo { locale: Locale; path?: string; title: string; description: string; image?: string; noIndex?: boolean; type?: "website" | "article" }

export function buildMetadata({ locale, path = "", title, description, image, noIndex = false, type = "website" }: PageSeo): Metadata {
  const t = getDictionary(locale);
  const ogImage = absoluteUrl(image ?? site.ogDefault);
  const canonical = absoluteUrl(localePath(locale, path));
  const fullTitle = title === t.meta.siteName ? title : `${title} | ${t.meta.siteName}`;
  return {
    metadataBase: new URL(site.url),
    title: fullTitle,
    description,
    keywords: t.meta.keywords,
    alternates: { canonical, languages: languageAlternates(locale, path) },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: {
      type, title: fullTitle, description, url: canonical, siteName: t.meta.siteName,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
      images: [{ url: ogImage, width: 1200, height: 630, alt: t.meta.siteName }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage] },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
      shortcut: ["/favicon.ico"],
    },
    manifest: "/manifest.webmanifest",
    applicationName: t.meta.siteName,
    appleWebApp: { capable: true, statusBarStyle: "default", title: t.meta.siteName },
    formatDetection: { telephone: false, email: false, address: false },
  };
}
