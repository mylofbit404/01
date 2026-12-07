import type { Locale } from "@/lib/i18n/config";

export interface NavItem { key: string; href: (locale: Locale) => string; labelKey: keyof import("@/lib/i18n/dictionaries").Dictionary["nav"] }

const base = (locale: Locale, path = "") => `/${locale}${path}`;

export const navigation: NavItem[] = [
  { key: "home", href: (l) => base(l), labelKey: "home" },
  { key: "about", href: (l) => base(l, "/about"), labelKey: "about" },
  { key: "services", href: (l) => base(l, "/services"), labelKey: "services" },
  { key: "portfolio", href: (l) => base(l, "/portfolio"), labelKey: "portfolio" },
  { key: "certifications", href: (l) => base(l, "/certifications"), labelKey: "certifications" },
  { key: "faq", href: (l) => base(l, "/faq"), labelKey: "faq" },
  { key: "contact", href: (l) => base(l, "/contact"), labelKey: "contact" },
];
