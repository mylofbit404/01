"use client";

import Link from "next/link";

export default function LocaleError({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="section" style={{ textAlign: "center" }} aria-labelledby="err-h" role="alert">
      <h1 id="err-h">Something went wrong</h1>
      <p>The page could not be shown.</p>
      <p style={{ display: "flex", gap: "var(--space-3)", justifyContent: "center" }}>
        <button type="button" className="btn" onClick={reset}>Try again</button>
        <Link className="btn secondary" href="/en">Go home</Link>
      </p>
    </section>
  );
}
