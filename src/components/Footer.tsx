import type { Dictionary } from "@/lib/i18n/dictionaries";
import { Year } from "@/components/Year";

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="site-footer">
      <div className="container small muted">{t.footer.copyright} <Year /></div>
    </footer>
  );
}
