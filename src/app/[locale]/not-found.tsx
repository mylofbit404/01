import Link from "next/link";
import { defaultLocale } from "@/lib/i18n/config";

export default function LocaleNotFound() {
  return (
    <section className="section" style={{ textAlign: "center" }} aria-labelledby="nf-h">
      <h1 id="nf-h">Page not found</h1>
      <p>The page you wanted is not here.</p>
      <p><Link className="btn" href={`/${defaultLocale}`}>Go home</Link></p>
    </section>
  );
}
