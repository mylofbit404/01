import Link from "next/link";
import { defaultLocale } from "@/lib/i18n/config";

export default function NotFound() {
  return (
    <main className="container section" style={{ textAlign: "center" }}>
      <h1>Page not found</h1>
      <p>The page you wanted is not here.</p>
      <p><Link className="btn" href={`/${defaultLocale}`}>Go home</Link></p>
    </main>
  );
}
