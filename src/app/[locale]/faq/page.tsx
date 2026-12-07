import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: "faq", title: t.faq.title, description: t.faq.lead });
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const lng = locale as Locale;
  const t = getDictionary(lng);
  const f = t.faq;
  return (
    <section className="section" aria-labelledby="faq-h">
      <JsonLd data={breadcrumbJsonLd([{ name: t.nav.home, path: `/${lng}` }, { name: f.title, path: `/${lng}/faq` }])} />
      <JsonLd data={faqJsonLd(f.items)} />
      <p className="kicker">{f.kicker}</p>
      <h1 id="faq-h">{f.title}</h1>
      <p className="lead">{f.lead}</p>
      {f.items.length === 0 ? (
        <div className="card" style={{ marginTop: "var(--space-6)" }}><h2>{f.emptyTitle}</h2><p>{f.emptyBody}</p></div>
      ) : (
        <div style={{ marginTop: "var(--space-6)" }}>
          {f.items.map((item) => (
            <details key={item.q} className="details"><summary>{item.q}</summary><div>{item.a}</div></details>
          ))}
        </div>
      )}
    </section>
  );
}
