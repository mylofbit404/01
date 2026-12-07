export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeMeta: Record<Locale, { lang: string; name: string; hreflang: string; ogLocale: string; dir: "ltr" }> = {
  en: { lang: "en", name: "English", hreflang: "en", ogLocale: "en_US", dir: "ltr" },
  id: { lang: "id", name: "Indonesian", hreflang: "id", ogLocale: "id_ID", dir: "ltr" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "id" : "en";
}
