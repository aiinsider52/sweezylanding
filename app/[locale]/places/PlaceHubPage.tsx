import Image from "next/image";
import Link from "next/link";
import type { Locale } from "../../../lib/i18n";
import { destinationImage, type TravelDestination } from "../../../data/travel-destinations";
import { PageHead } from "../../components/kit/Kit";
import { PlaceCard } from "./PlaceCard";
import styles from "./travel.module.css";

export function PlaceHubPage({ locale, title, description, places }: { locale: Locale; title: string; description: string; places: TravelDestination[] }) {
  const back = locale === "uk" ? "Усі місця" : locale === "de" ? "Alle Orte" : "All places";
  const open = locale === "uk" ? "Відкрити гід" : locale === "de" ? "Guide öffnen" : "Open guide";
  const cover = places[0];
  return <main lang={locale} className={styles.page}><div className={styles.hubShell}>
    <Link href={`/${locale}/places`} className={styles.hubBack}><span aria-hidden="true">←</span> {back}</Link>
    <PageHead
      kicker="SWEEZY · SWITZERLAND"
      title={title}
      sub={description}
      aside={<div className={styles.hubCover}>
        <Image src={destinationImage(cover, 1)} alt={cover.alt[locale][1]} fill priority sizes="(max-width: 900px) 100vw, 45vw" />
        <strong className={styles.hubCount}>{places.length}</strong>
      </div>}
    />
    <div className={`${styles.grid} ${styles.hubGrid}`}>{places.map((place, index) => <PlaceCard key={place.slug} place={place} locale={locale} index={index} openLabel={open} priority={index < 2} sizes="(max-width: 640px) 100vw, 50vw" />)}</div>
  </div></main>;
}
