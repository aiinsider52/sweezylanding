import Image from "next/image";
import Link from "next/link";
import type { Locale } from "../../lib/i18n";
import { COUNTRIES, countryData, countryPath, dachCopy, type Country } from "../../data/dach";
import styles from "../[locale]/countries/dach.module.css";

/** Photo tiles like the home page "choose your country" block; the whole tile opens the hub. */
export function CountryCards({ locale, exclude }: { locale: Locale; exclude?: Country }) {
  return <div className={styles.countries} data-count={exclude ? 2 : 3}>{COUNTRIES.filter(country => country !== exclude).map(country => {
    const item = countryData[country];
    return <article className={styles.country} key={country}>
      <div className={styles.photo}><Image src={item.image} alt={item.alt[locale]} fill sizes={`(max-width: 700px) 100vw, (max-width: 900px) 45vw, ${exclude ? "50vw" : "33vw"}`} /><span className={styles.countryCode}>{item.code}</span></div>
      <div className={styles.countryBody}>
        <div className={styles.countryTop}><h2>{item.name[locale]}</h2><Link className={styles.countryLink} href={countryPath(locale, country)}>{dachCopy[locale].open} ↗</Link></div>
        <p>{item.description[locale]}</p>
      </div>
    </article>;
  })}</div>;
}
