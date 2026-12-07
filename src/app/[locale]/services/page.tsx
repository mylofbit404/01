import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/lib/data/services";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: "services", title: t.services.title, description: t.services.lead });
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const lng = locale as Locale;
  const t = getDictionary(lng);
  const s = t.services;
  return (
    <section className="section" aria-labelledby="services-h">
      <JsonLd data={breadcrumbJsonLd([{ name: t.nav.home, path: `/${lng}` }, { name: s.title, path: `/${lng}/services` }])} />
      <p className="kicker">{s.kicker}</p>
      <h1 id="services-h">{s.title}</h1>
      <p className="lead">{s.lead}</p>
      <p className="note">{s.note}</p>
      <div className="grid grid-3" style={{ marginTop: "var(--space-8)" }}>
        {services.map((item) => (<article key={item.key} className="card"><h2>{item.title[lng]}</h2><p>{item.body[lng]}</p></article>))}
      </div>
      <hr className="weld-seam" />
      <h2>{s.processTitle}</h2>
      <ol className="grid grid-2" style={{ paddingLeft: "1.2rem" }}>
        {s.process.map((step) => (<li key={step.title} className="card"><strong>{step.title}</strong><p>{step.body}</p></li>))}
      </ol>
      <p className="note"></p>
    </section>
  );
}
