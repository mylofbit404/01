"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import { otherLocale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { navigation } from "@/lib/data/navigation";
import { site } from "@/lib/data/site";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const pathname = usePathname() ?? `/${locale}`;
  const other = otherLocale(locale);
  const segments = pathname.split("/").filter(Boolean);
  const rest = segments.slice(1).join("/");
  const currentHref = `/${locale}${rest ? `/${rest}` : ""}`;
  const otherHref = `/${other}${rest ? `/${rest}` : ""}`;

  const links = navigation.map((item) => {
    const href = item.href(locale);
    const current = pathname === href || pathname === `${href}/`;
    return { item, href, current };
  });

  return (
    <header className="site-header">
      <div className="container header-inner">
        <details className="nav-sidebar mobile-nav">
          <summary className="icon-btn nav-toggle" aria-label={t.nav.openMenu} title={t.nav.openMenu}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            <span className="sr-only">{t.nav.openMenu}</span>
          </summary>
          <nav className="sidebar-nav" id="site-nav-mobile" aria-label={t.nav.label}>
            <ul className="nav-list">
              {links.map(({ item, href, current }) => (
                <li key={item.key}><Link href={href} aria-current={current ? "page" : undefined}>{t.nav[item.labelKey]}</Link></li>
              ))}
            </ul>
          </nav>
        </details>

        <Link href={`/${locale}`} className="brand">
          <img src={site.logoMark} alt="" width={32} height={32} />
          <span className="brand-text">{t.meta.siteName}</span>
        </Link>

        <nav className="desktop-nav" aria-label={t.nav.label}>
          <ul className="nav-list">
            {links.map(({ item, href, current }) => (
              <li key={item.key}><Link href={href} aria-current={current ? "page" : undefined}>{t.nav[item.labelKey]}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="controls">
          <span className="lang-links" aria-label={t.language.label}>
            <Link href={currentHref} aria-current="true" lang={locale} title={locale === "en" ? t.language.en : t.language.id}>{locale === "en" ? "EN" : "ID"}<span className="sr-only"> {locale === "en" ? t.language.en : t.language.id}</span></Link>
            <Link href={otherHref} lang={other} title={`${t.language.switchTo}: ${other === "id" ? t.language.id : t.language.en}`}>{other === "id" ? "ID" : "EN"}<span className="sr-only"> {other === "id" ? t.language.id : t.language.en}</span></Link>
          </span>
          <ThemeToggle label={t.theme.toggle} lightLabel={t.theme.light} darkLabel={t.theme.dark} />
        </div>
      </div>
    </header>
  );
}
