import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, personJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { CopyButton } from "@/components/CopyButton";
import { site } from "@/lib/data/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: "contact", title: t.contact.title, description: t.contact.lead });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const lng = locale as Locale;
  const t = getDictionary(lng);
  const c = t.contact;
  const email = site.contact.email;
  const phone = site.contact.phone;
  const emailHref = `mailto:${email}`;
  const phoneHref = `tel:${phone.replace(/[^+0-9]/g, "")}`;

  return (
    <section className="section contact-section" aria-labelledby="contact-h">
      <JsonLd data={personJsonLd(lng)} />
      <JsonLd data={breadcrumbJsonLd([{ name: t.nav.home, path: `/${lng}` }, { name: c.title, path: `/${lng}/contact` }])} />
      <p className="kicker">{c.kicker}</p>
      <h1 id="contact-h">{c.title}</h1>
      <p className="lead">{c.lead}</p>
      <article className="card contact-card">
        <h2>{c.title}</h2>
        <p className="muted">{c.note}</p>
        <dl className="contact-details">
          <div className="contact-row">
            <dt>{c.email}</dt>
            <dd>
              <a className="contact-link" href={emailHref}>{email}</a>
              <CopyButton value={email} idleLabel={c.copy} copiedLabel={c.copied} ariaLabel={c.copyEmail} />
            </dd>
          </div>
          <div className="contact-row">
            <dt>{c.phone}</dt>
            <dd>
              <a className="contact-link" href={phoneHref}>{phone}</a>
              <CopyButton value={phone} idleLabel={c.copy} copiedLabel={c.copied} ariaLabel={c.copyPhone} />
            </dd>
          </div>
        </dl>
        <div className="contact-actions">
          <a className="btn" href={emailHref}>{c.visitEmail}</a>
          <a className="btn secondary" href={phoneHref}>{c.visitPhone}</a>
        </div>
      </article>
    </section>
  );
}
