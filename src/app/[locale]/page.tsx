import Link from "next/link";
import Image from "next/image";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { personJsonLd, websiteJsonLd, creativeWorkJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/data/site";
import { projects } from "@/lib/data/projects";
import { person } from "@/lib/data/person";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return buildMetadata({ locale, title: t.meta.siteName, description: t.meta.description });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const lng = locale as Locale;
  const t = getDictionary(lng);
  const h = t.home;

  return (
    <>
      <JsonLd data={personJsonLd(lng)} />
      <JsonLd data={websiteJsonLd(lng)} />
      <JsonLd data={creativeWorkJsonLd(projects.map((p) => ({ name: p.title[lng], description: p.body[lng], image: p.image, path: `/${lng}/portfolio` })))} />

      <section className="hero" aria-labelledby="hero-title">
        <div>
          <p className="kicker">{h.kicker}</p>
          <h1 id="hero-title">{h.headline}</h1>
          <p className="lead">{h.sub}</p>
          <p className="note">{h.personalNote}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", marginTop: "var(--space-4)" }}>
            <Link className="btn" href={`/${lng}/contact`}>{t.cta.contact}</Link>
            <Link className="btn secondary" href={`/${lng}/portfolio`}>{t.cta.viewWork}</Link>
          </div>
          
        </div>
        <div className="hero-media">
          <Image src={site.hero} alt={h.portraitAlt} width={1600} height={900} priority sizes="(max-width: 860px) 100vw, 45vw" />
          
        </div>
      </section>

      <hr className="weld-seam" />

      <section className="section" aria-labelledby="services-title">
        <p className="kicker">{t.nav.services}</p>
        <h2 id="services-title">{h.servicesTitle}</h2>
        <p className="lead">{h.servicesBody}</p>
        <div className="grid grid-3" style={{ marginTop: "var(--space-6)" }}>
          <article className="card"><h3>{t.services.items[0].title}</h3><p>{t.services.items[0].body}</p></article>
          <article className="card"><h3>{t.services.items[1].title}</h3><p>{t.services.items[1].body}</p></article>
          <article className="card"><h3>{t.services.items[2].title}</h3><p>{t.services.items[2].body}</p></article>
        </div>
        <p style={{ marginTop: "var(--space-6)" }}><Link className="btn secondary" href={`/${lng}/services`}>{t.cta.readMore} {t.nav.services}</Link></p>
      </section>

      <section className="section" aria-labelledby="work-title">
        <p className="kicker">{t.nav.portfolio}</p>
        <h2 id="work-title">{h.workTitle}</h2>
        <p className="lead">{h.workBody}</p>
        <div className="gallery" style={{ marginTop: "var(--space-6)" }}>
          {projects.map((p) => (
            <article key={p.slug} className="gallery-item">
              <Image src={p.image} alt={p.imageAlt[lng]} width={1200} height={900} loading="lazy" sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" />
              <div className="gallery-caption"><strong>{p.title[lng]}</strong><p className="small muted">{p.body[lng]}</p></div>
            </article>
          ))}
        </div>
        <p style={{ marginTop: "var(--space-6)" }}><Link className="btn secondary" href={`/${lng}/portfolio`}>{t.cta.viewWork}</Link></p>
      </section>

      <section className="section" aria-labelledby="about-title">
        <div className="grid grid-2" style={{ alignItems: "center" }}>
          <Image className="portrait" src={person.portrait} alt={person.portraitAlt[lng]} width={1200} height={1200} loading="lazy" sizes="(max-width: 860px) 100vw, 40vw" />
          <div>
            <p className="kicker">{t.nav.about}</p>
            <h2 id="about-title">{person.role[lng]}</h2>
            <p>{person.summary[lng]}</p>
            <p className="note">{h.personalNote}</p>
            <p><Link className="btn secondary" href={`/${lng}/about`}>{t.cta.readMore} {t.nav.about}</Link></p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-title">
        <p className="kicker">{t.nav.contact}</p>
        <h2 id="contact-title">{h.contactTitle}</h2>
        <p className="lead">{h.contactBody}</p>
        <p><Link className="btn" href={`/${lng}/contact`}>{t.cta.contact}</Link></p>
      </section>
    </>
  );
}
