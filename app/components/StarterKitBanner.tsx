import Image from "next/image";
import Link from "next/link";
import type { Locale } from "../../lib/i18n";
import { firstWeek } from "../../data/first-week";
import { downloadCoverAlt } from "../../data/downloads";
import styles from "./StarterKit.module.css";
import { DownloadLink } from "./DownloadLink";
import { DisplayTitle, splitTitle } from "./kit/Kit";

/** "Перші 7 днів у Швейцарії" → the place ("у Швейцарії", "in Switzerland") goes on the lime marker. */
export function placeSplit(title: string): [string, string] {
  const cut = Math.max(title.lastIndexOf(" у "), title.lastIndexOf(" в "), title.lastIndexOf(" in "));
  return cut > 0 ? [title.slice(0, cut), title.slice(cut + 1)] : splitTitle(title);
}

export function StarterKitBanner({ locale }: { locale: Locale }) {
  const copy = firstWeek[locale];
  return <section className={styles.banner} aria-label={copy.badge}>
    <div className={styles.bannerInner}>
      <div className={styles.bannerCover}><Image src={`/downloads/sweezy-first-week-cover-${locale}.webp`} alt={downloadCoverAlt("first-week", locale)} width={714} height={1010} sizes="(max-width: 700px) 76px, 112px" /></div>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{copy.badge}</p>
        <DisplayTitle title={placeSplit(copy.title)} className={styles.title} />
        <p className={styles.intro}>{copy.intro}</p>
        <div className={styles.actions}>
          <DownloadLink asset="first-week" locale={locale} placement="starter-kit-banner" className={styles.button}>{copy.download}<span aria-hidden>↓</span></DownloadLink>
          <Link href={`/${locale}/starter-kit`} className={styles.secondary}>{copy.open}<span aria-hidden>→</span></Link>
        </div>
        <p className={styles.downloadNote}>{locale === "uk" ? "Безкоштовно · 5 сторінок · Без реєстрації" : locale === "de" ? "Kostenlos · 5 Seiten · Ohne Anmeldung" : "Free · 5 pages · No signup"}</p>
      </div>
    </div>
  </section>;
}
