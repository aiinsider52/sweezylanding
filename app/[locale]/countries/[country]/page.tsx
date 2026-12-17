import { imageObject } from "../../../../lib/image-schema";
import { CommunityInvite } from "../../../components/CommunityInvite";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppleLogo, ArrowDown, ArrowUpRight, Briefcase, Buildings, IdentificationCard, Info, Storefront } from "@phosphor-icons/react/dist/ssr";
import { isLocale } from "../../../../lib/blog";
import { BASE_URL, buildLocaleAlternates } from "../../../../lib/alternates";
import { APP_STORE_URL } from "../../../../lib/links";
import { COUNTRIES, countrySeoTitles, countryData, countryPath, isCountry, dachCopy, DACH_TOPICS, topicNames, topicHref, countrySources, REVIEWED_AT, type DachTopic } from "../../../../data/dach";
import { dachSupport } from "../../../../data/dach-support";
import { CITY_SLUGS, dachCities, cityPath } from "../../../../lib/dach-cities";
import { DOWNLOADS } from "../../../../data/downloads";
import { LeadMagnetBanner } from "../../../components/LeadMagnetBanner";
import { JsonLd } from "../../../components/seo/JsonLd";
import styles from "./country.module.css";

const UI = {
  uk: { app: "Завантажити Sweezy", start: "З чого почати", cities: "Міста", routes: "Українські послуги та бізнес-маршрути", canton: "Гіди по кантонах", compare: "Порівняти бізнес у трьох країнах DACH", site: "Сайт" },
  en: { app: "Get Sweezy", start: "Where to start", cities: "Cities", routes: "Ukrainian-language services and business routes", canton: "Canton guides", compare: "Compare business routes across DACH (Ukrainian)", site: "Website" },
  de: { app: "Sweezy laden", start: "Womit beginnen", cities: "Städte", routes: "Ukrainischsprachige Angebote und Gründungswege", canton: "Kantonale Ratgeber", compare: "Gründung in drei DACH-Ländern vergleichen (Ukrainisch)", site: "Website" },
} as const;

const TOPIC_ICONS: Record<DachTopic, JSX.Element> = {
  registration: <IdentificationCard size={24} weight="bold" />,
  work: <Briefcase size={24} weight="bold" />,
  business: <Storefront size={24} weight="bold" />,
};

function Chevron() {
  return <svg className={styles.chevron} viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function generateStaticParams() { return ["uk", "en", "de"].flatMap(locale => COUNTRIES.map(country => ({ locale, country }))); }
export function generateMetadata({ params }: { params: { locale: string; country: string } }): Metadata {
  if (!isLocale(params.locale) || !isCountry(params.country)) return {};
  const locale = params.locale, country = params.country, item = countryData[country];
  const image = country === "switzerland" ? item.image : `/editorial/countries/${country}-social.jpg`;
  return { title: `${countrySeoTitles[country][locale]} | Sweezy`, description: item.description[locale], alternates: buildLocaleAlternates(locale, `/countries/${country}`), openGraph: { title: item.title[locale], description: item.description[locale], url: `${BASE_URL}${countryPath(locale, country)}`, images: [{ url: image, alt: item.alt[locale] }] }, twitter: { card: "summary_large_image", images: [{ url: image, alt: item.alt[locale] }] } };
}

export default function CountryHub({ params }: { params: { locale: string; country: string } }) {
  if (!isLocale(params.locale) || !isCountry(params.country)) notFound();
  const locale = params.locale, country = params.country, item = countryData[country], c = dachCopy[locale], ui = UI[locale];
  const resources = country === "switzerland" ? [] : dachSupport[country];
  const cities = CITY_SLUGS.filter(city => dachCities[city].country === country);
  const url = `${BASE_URL}${countryPath(locale, country)}`;
  const swiss = country === "switzerland";
  const routes = [
    ...(swiss ? [
      { href: "/uk/blog/biznes-u-shveytcariyi-dlya-ukrayintsiv", label: c.businessAction },
      { href: `/${locale}/guides`, label: ui.canton },
    ] : []),
    { href: `/uk/services/country/${country}`, label: `${c.services} (UK)` },
    { href: "/uk/blog/biznes-dach-dlya-ukrayintsiv", label: ui.compare },
  ];

  return <main className={styles.main} lang={locale}>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: item.title[locale], description: item.description[locale], url, inLanguage: locale, primaryImageOfPage: imageObject(item.image, item.alt[locale], locale), about: { "@type": "Country", name: item.name[locale] }, mainEntity: { "@type": "ItemList", itemListElement: DACH_TOPICS.map((topic, i) => ({ "@type": "ListItem", position: i + 1, name: topicNames[topic][locale], url: `${BASE_URL}${topicHref(locale, country, topic)}` })) } }} />

    <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href={`/${locale}`}>Sweezy</Link><span>/</span><Link href={`/${locale}/countries`}>DACH</Link><span>/</span><span>{item.name[locale]}</span></nav>

    <header className={styles.hero}>
      <Image src={item.image} alt={item.alt[locale]} fill priority sizes="100vw" />
      <div className={styles.heroShade} aria-hidden="true" />
      <div className={styles.heroCopy}>
        <p className={styles.heroChip}><b>{item.code}</b>{item.name[locale]}</p>
        <h1>{item.title[locale]}</h1>
        <p className={styles.heroLead}>{item.description[locale]}</p>
        <div className={styles.heroActions}>
          <a className={styles.btnLime} href={APP_STORE_URL} target="_blank" rel="noreferrer noopener"><AppleLogo size={18} weight="fill" aria-hidden="true" />{ui.app}</a>
          <a className={styles.btnGlass} href="#topics">{ui.start}<ArrowDown size={16} weight="bold" aria-hidden="true" /></a>
        </div>
      </div>
    </header>

    <section className={styles.section} id="topics" aria-labelledby="topics-title">
      <div className={styles.head}><h2 id="topics-title" className={styles.title}>{c.topics}</h2></div>
      <ul className={styles.topics}>
        {DACH_TOPICS.map((topic, index) => <li key={topic}>
          <Link href={topicHref(locale, country, topic)} className={styles.topic} data-tone={index === 0 ? "dark" : "soft"}>
            <span className={styles.topicTop}>
              <span className={styles.topicIcon} aria-hidden="true">{TOPIC_ICONS[topic]}</span>
              <span className={styles.topicIndex}>0{index + 1}</span>
            </span>
            <strong>{topicNames[topic][locale]}</strong>
            <span className={styles.topicOpen}>{c.open}<span className={styles.arrow} aria-hidden="true"><ArrowUpRight size={15} weight="bold" /></span></span>
          </Link>
        </li>)}
      </ul>
      <p className={styles.note}><Info size={18} weight="bold" aria-hidden="true" />{c.scope}</p>
    </section>

    {cities.length > 0 && <section className={styles.section} aria-labelledby="cities-title">
      <div className={styles.head}>
        <div><p className={styles.kicker}>{cities.map(city => dachCities[city].name[locale]).join(" · ")}</p><h2 id="cities-title" className={styles.title}>{ui.cities}</h2></div>
      </div>
      <ul className={styles.rows}>
        {cities.map(city => <li key={city}><Link href={cityPath(locale, city)} className={styles.row}>
          <span className={styles.rowIcon} aria-hidden="true"><Buildings size={19} weight="bold" /></span>
          <span className={styles.rowText}><strong>{dachCities[city].name[locale]}</strong><small>{dachCities[city].description[locale]}</small></span>
          <Chevron />
        </Link></li>)}
      </ul>
    </section>}

    <div className={styles.section}><LeadMagnetBanner locale={locale} asset={item.starter} placement={`country-${country}`} /></div>

    <section className={styles.section} id={swiss ? "business" : undefined} aria-labelledby="routes-title">
      <div className={styles.head}>
        <div><h2 id="routes-title" className={styles.title}>{swiss ? DOWNLOADS["business-ch"].title[locale] : ui.routes}</h2>{swiss && <p className={styles.sub}>{c.businessNote}</p>}</div>
      </div>
      <ul className={styles.rows}>
        {routes.map(route => <li key={route.href}><Link href={route.href} className={styles.row}>
          <span className={styles.rowIcon} aria-hidden="true"><Storefront size={18} weight="bold" /></span>
          <span className={styles.rowText}><strong>{route.label}</strong></span>
          <Chevron />
        </Link></li>)}
      </ul>
    </section>

    {resources.length > 0 && <section className={styles.section} aria-labelledby="support-title">
      <div className={styles.head}><h2 id="support-title" className={styles.title}>{c.services}</h2></div>
      <ul className={styles.support}>
        {resources.map(resource => <li key={resource.id} className={styles.supportCard}>
          <p className={styles.kicker}>{resource.kind[locale]}</p>
          <h3>{resource.name}</h3>
          <p className={styles.supportCity}>{resource.city}</p>
          <p className={styles.supportText}>{resource.description[locale]}</p>
          <div className={styles.chips}>
            <a href={resource.url} target="_blank" rel="noreferrer noopener" data-service={resource.id} data-service-action="website">{ui.site} ↗</a>
            {resource.phone && <a href={`tel:${resource.phone}`} data-service={resource.id} data-service-action="phone">{resource.phone}</a>}
            {resource.email && <a href={`mailto:${resource.email}`} data-service={resource.id} data-service-action="email">Email ↗</a>}
          </div>
        </li>)}
      </ul>
    </section>}

    <div className={styles.section}><LeadMagnetBanner locale={locale} asset={item.business} placement={`country-business-${country}`} /></div>

    <section className={styles.section} aria-labelledby="sources-title">
      <div className={styles.head}>
        <div><p className={styles.kicker}>{c.reviewed}: <time dateTime={REVIEWED_AT}>{new Date(`${REVIEWED_AT}T12:00:00Z`).toLocaleDateString(locale === "uk" ? "uk-UA" : locale === "de" ? "de-DE" : "en-GB")}</time></p><h2 id="sources-title" className={styles.title}>{c.sources}</h2></div>
      </div>
      <ul className={styles.chips}>{countrySources[country].map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer noopener">{source.name} ↗</a></li>)}</ul>
    </section>

    <div className={styles.section}><CommunityInvite locale={locale} placement="country-community" /></div>

    <section className={styles.section} aria-labelledby="other-title">
      <div className={styles.head}><h2 id="other-title" className={styles.title}>{c.other}</h2></div>
      <ul className={styles.others}>
        {COUNTRIES.filter(other => other !== country).map(other => <li key={other}>
          <Link href={countryPath(locale, other)} className={styles.other}>
            <span className={styles.otherPhoto}><Image src={countryData[other].image} alt={countryData[other].alt[locale]} fill sizes="(max-width: 700px) 90vw, 50vw" /><b>{countryData[other].code}</b></span>
            <span className={styles.otherName}><strong>{countryData[other].name[locale]}</strong><span>{c.open} →</span></span>
          </Link>
        </li>)}
      </ul>
    </section>
  </main>;
}
