import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, personJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { person } from "@/lib/data/person";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: "about", title: t.about.title, description: t.about.lead });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const lng = locale as Locale;
  const t = getDictionary(lng);
  const a = t.about;
  return (
    <section className="section" aria-labelledby="about-h">
      <JsonLd data={personJsonLd(lng)} />
      <JsonLd data={breadcrumbJsonLd([{ name: t.nav.home, path: `/${lng}` }, { name: a.title, path: `/${lng}/about` }])} />
      <p className="kicker">{a.kicker}</p>
      <h1 id="about-h">{a.title}</h1>
      <p className="lead">{a.lead}</p>
      <div className="grid grid-2" style={{ marginTop: "var(--space-8)", alignItems: "start" }}>
        <Image className="portrait" src={person.portrait} alt={a.portraitAlt} width={1200} height={1200} loading="lazy" sizes="(max-width: 860px) 100vw, 40vw" />
        <div className="prose">
          {a.sections.map((s) => (<div key={s.title}><h2>{s.title}</h2><p>{s.body}</p></div>))}
          <hr className="weld-seam" />
          <h2>{a.personalTitle}</h2>
          <p>{a.personalBody}</p>
          <p className="note"></p>
        </div>
      </div>
    </section>
  );
}
