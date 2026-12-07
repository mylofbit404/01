import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: "accessibility", title: t.accessibility.title, description: t.accessibility.body });
}

export default async function AccessibilityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale as Locale);
  return (<section className="section prose" aria-labelledby="a11y-h"><h1 id="a11y-h">{t.accessibility.title}</h1><p>{t.accessibility.body}</p></section>);
}
