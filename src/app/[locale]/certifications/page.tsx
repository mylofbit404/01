import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { certifications } from "@/lib/data/certifications";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: "certifications", title: t.certifications.title, description: t.certifications.lead });
}

export default async function CertificationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const lng = locale as Locale;
  const t = getDictionary(lng);
  const c = t.certifications;
  return (
    <section className="section" aria-labelledby="certs-h">
      <JsonLd data={breadcrumbJsonLd([{ name: t.nav.home, path: `/${lng}` }, { name: c.title, path: `/${lng}/certifications` }])} />
      <p className="kicker">{c.kicker}</p>
      <h1 id="certs-h">{c.title}</h1>
      <p className="lead">{c.lead}</p>
      <p className="note">{c.note}</p>
      {certifications.length === 0 ? (
        <div className="card" style={{ marginTop: "var(--space-6)" }}><h2>{c.emptyTitle}</h2><p>{c.emptyBody}</p></div>
      ) : (
        <div className="grid grid-2" style={{ marginTop: "var(--space-6)" }}>
          {certifications.map((cert) => (
            <article key={cert.id} className="card">
              <h2>{cert.name[lng]}</h2>
              {cert.scan ? <Image src={cert.scan} alt={cert.scanAlt?.[lng] ?? c.scanAlt} width={1200} height={900} loading="lazy" /> : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
