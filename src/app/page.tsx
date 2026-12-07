import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { defaultLocale } from "@/lib/i18n/config";
import { site } from "@/lib/data/site";

export const metadata: Metadata = {
  alternates: { canonical: `${site.url}/${defaultLocale}` },
  robots: { index: false, follow: true },
};

export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
