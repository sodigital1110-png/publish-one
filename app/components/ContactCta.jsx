import Link from "next/link";
import styles from "./content.module.css";
import { site } from "../lib/site";
import { freeAudit } from "../lib/pricing";

// Pages that aren't in English pass their own button labels and hide the English free-audit line.
export function ContactCta({ title = "Ready to grow your brand?", text, button = "Start a project with SO Digital", call = "Call", audit = true }) {
  return (
    <section className={styles.ctaBox} aria-labelledby="cta-title">
      <h2 id="cta-title" className={styles.h2}>{title}</h2>
      <p className={styles.text}>
        {text ||
          `Tell us about your project and we'll get back to you within 24 hours. SO Digital is based in ${site.address.locality}, ${site.address.countryName}.`}
      </p>
      {audit && (
        <p className={styles.text} style={{ marginTop: 8 }}>
          <strong>{freeAudit.short}:</strong> include your website address and we&apos;ll send a free SEO audit report.
        </p>
      )}
      <div className={styles.ctaRow}>
        <Link href="/contact" className={styles.button}>{button}</Link>
        <a href={`tel:${site.phone}`} className={styles.buttonGhost}>{call} {site.phoneDisplay}</a>
      </div>
    </section>
  );
}
