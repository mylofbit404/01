import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, creativeWorkJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { projects } from "@/lib/data/projects";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: "portfolio", title: t.portfolio.title, description: t.portfolio.lead });
}

export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const lng = locale as Locale;
  const t = getDictionary(lng);
  const p = t.portfolio;
  return (
    <section className="section" aria-labelledby="portfolio-h">
      <JsonLd data={breadcrumbJsonLd([{ name: t.nav.home, path: `/${lng}` }, { name: p.title, path: `/${lng}/portfolio` }])} />
      <JsonLd data={creativeWorkJsonLd(projects.map((x) => ({ name: x.title[lng], description: x.body[lng], image: x.image, path: `/${lng}/portfolio` })))} />
      <p className="kicker">{p.kicker}</p>
      <h1 id="portfolio-h">{p.title}</h1>
      <p className="lead">{p.lead}</p>
      
      <h2 className="sr-only">{p.galleryTitle}</h2>
      {projects.length === 0 ? (
        <div className="card" style={{ marginTop: "var(--space-6)" }}><h2>{p.emptyTitle}</h2><p>{p.emptyBody}</p></div>
      ) : (
        <div className="gallery" style={{ marginTop: "var(--space-6)" }}>
          {projects.map((x) => (
            <article key={x.slug} className="gallery-item">
              <Image src={x.image} alt={x.imageAlt[lng]} width={1200} height={900} loading="lazy" sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" />
              <div className="gallery-caption"><strong>{x.title[lng]}</strong><p className="small muted">{x.body[lng]}</p></div>
            </article>
          ))}
        </div>
      )}
      
    </section>
  );
}
