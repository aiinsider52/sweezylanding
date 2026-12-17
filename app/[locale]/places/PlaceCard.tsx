import Image from "next/image";
import Link from "next/link";
import { destinationImage, type TravelDestination } from "../../../data/travel-destinations";
import type { Locale } from "../../../lib/i18n";
import { ArrowUpRight } from "../../components/kit/Kit";
import styles from "./travel.module.css";

/** Photo card in the app's language: a soft card with an inset photo, region, title, summary and an open arrow. */
export function PlaceCard({ place, locale, index, openLabel, sizes, priority = false, summary = true, headingAs: Heading = "h2" }: {
  place: TravelDestination; locale: Locale; index?: number; openLabel: string; sizes: string; priority?: boolean; summary?: boolean; headingAs?: "h2" | "h3";
}) {
  return <Link href={`/${locale}/places/${place.slug}`} className={styles.card}>
    <div className={styles.media}>
      <Image src={destinationImage(place)} alt={place.alt[locale][0]} fill priority={priority} sizes={sizes} />
      {index !== undefined ? <span className={styles.mediaIndex}>{String(index + 1).padStart(2, "0")}</span> : null}
    </div>
    <div className={styles.copy}>
      <p className={styles.meta}>{place.region[locale]}</p>
      <Heading>{place.title[locale]}</Heading>
      {summary ? <p className={styles.summary}>{place.summary[locale]}</p> : null}
      <span className={styles.open}>{openLabel}<span className={styles.openArrow} aria-hidden="true"><ArrowUpRight /></span></span>
    </div>
  </Link>;
}
