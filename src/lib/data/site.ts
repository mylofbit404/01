import type { Locale } from "@/lib/i18n/config";

export const site = {
  name: "Rizal Hakim",
  shortName: "Rizal Hakim",
  url: "https://example.com",
  defaultLocale: "en" as Locale,
  locales: ["en", "id"] as Locale[],
  themeColorLight: "#f6f7f8",
  themeColorDark: "#0e1114",
  personal: true,
  company: false,
  ogDefault: "/og/og-default.png",
  favicon: "/favicon.svg",
  logo: "/brand/logo.svg",
  logoMark: "/brand/logo-mark.svg",
  portrait: "/media/hero/hero.jpg",
  hero: "/media/hero/hero.jpg",
  contact: {
    email: "rizal.hakim@example.com",
    phone: "+62-812-0000-0000",
    addressLocality: "Surabaya",
    addressRegion: "East Java",
    addressCountry: "ID",
    sameAs: [] as string[],
  },
  sampleMediaNote: "Media replaceable.",
} as const;
