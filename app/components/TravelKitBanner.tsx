import { downloadCoverAlt } from "../../data/downloads";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "../../lib/i18n";
import { travelKitCopy, TRAVEL_KIT_SLUGS } from "../../data/travel-kit";
import { DownloadLink } from "./DownloadLink";
import { kit, splitTitle } from "./kit/Kit";
import styles from "./TravelKit.module.css";

/** Split "Швейцарія, яку варто побачити." after the comma; fall back to the kit's middle split. */
function bannerTitle(title: string): [string, string] {
  const comma = title.indexOf(", ");
  return comma > 0 ? [title.slice(0, comma + 1), title.slice(comma + 2)] : splitTitle(title);
}

export function TravelKitBanner({ locale, headingAs = "h2" }: { locale: Locale; headingAs?: "h1" | "h2" }) {
  const copy = travelKitCopy[locale];
  const Heading = headingAs;
  const [lead, mark] = bannerTitle(copy.title);
  const listHref = headingAs === "h1" ? "#travel-checklist" : `/${locale}/swiss-bucket-list`;
  return <section id="swiss-travel-kit" className={styles.banner} aria-label={copy.badge}>
    <div className={styles.bannerInner}>
      <Image className={styles.landscape} src="/destinations/swiss-discovery-oeschinen-2.webp" alt="" fill priority={headingAs === "h1"} sizes="100vw" />
      <div className={styles.shade} />
      <div className={styles.bannerCopy}>
        <p className={styles.eyebrow}><span aria-hidden="true">↗</span>{copy.badge}</p>
        <Heading>{lead}{mark ? <>{" "}<br /><span className={kit.mark}>{mark}</span></> : null}</Heading>
        <p className={styles.intro}>{copy.intro}</p>
        <div className={styles.actions}>
          <DownloadLink asset="travel-kit" locale={locale} placement="travel-kit-banner" className={styles.primary}>{copy.download}<span aria-hidden="true">↓</span></DownloadLink>
          <Link href={listHref} className={styles.secondary}>{copy.open}<span aria-hidden="true">↗</span></Link>
        </div>
        <ul className={styles.benefits}><li>{copy.free}</li><li>{copy.pages}</li><li>{copy.noSignup}</li></ul>
        <p className={styles.guideNote}>{copy.guideNote}</p>
      </div>
      <div className={styles.visual}>
        <div className={styles.coverBack} aria-hidden="true" />
        <Link className={styles.cover} href={listHref} aria-label={copy.open}>
          <Image src={`/downloads/sweezy-travel-kit-cover-${locale}.webp`} alt={downloadCoverAlt("travel-kit", locale)} width={714} height={1010} sizes="(max-width: 760px) 160px, 260px" />
        </Link>
        <div className={styles.count}><strong>{String(TRAVEL_KIT_SLUGS.length).padStart(2, "0")}</strong><span>{copy.destinations}</span></div>
        <p className={styles.photoLabel}>OESCHINENSEE / SWITZERLAND</p>
      </div>
    </div>
  </section>;
}
