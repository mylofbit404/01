import type { Locale } from "@/lib/i18n/config";
import { site } from "@/lib/data/site";
import { person } from "@/lib/data/person";
import { absoluteUrl } from "@/lib/seo";

export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function personJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absoluteUrl(`/${locale}#person`),
    name: person.name,
    jobTitle: person.role[locale],
    description: person.summary[locale],
    url: absoluteUrl(`/${locale}`),
    image: absoluteUrl(site.portrait),
    knowsAbout: person.knowsAbout,
    knowsLanguage: person.knowsLanguage,
    sameAs: site.contact.sameAs,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.contact.addressLocality,
      addressRegion: site.contact.addressRegion,
      addressCountry: site.contact.addressCountry,
    },
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl(`/${locale}`),
    inLanguage: locale,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: absoluteUrl(item.path) })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };
}

export function creativeWorkJsonLd(items: { name: string; description: string; image: string; path: string }[]) {
  return items.map((item) => ({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: item.name,
    description: item.description,
    image: absoluteUrl(item.image),
    url: absoluteUrl(item.path),
    creator: { "@type": "Person", name: person.name },
  }));
}
