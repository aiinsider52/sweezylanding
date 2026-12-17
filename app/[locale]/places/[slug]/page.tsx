import { imageObject } from "../../../../lib/image-schema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildLocaleAlternates, BASE_URL } from "../../../../lib/alternates";
import { buildDestinationEditorial } from "../../../../data/destination-editorial";
import { getDestinationDepth } from "../../../../data/destination-depth";
import { destinationImage, getTravelDestination, travelDestinations } from "../../../../data/travel-destinations";
import imageCredits from "../../../../data/destination-image-credits.json";
import { isLocale } from "../../../../lib/blog";
import type { Locale } from "../../../../lib/i18n";
import { Breadcrumb } from "../../../components/Breadcrumb";
import { ArrowUpRight, DisplayTitle, SectionHead, kit, splitTitle } from "../../../components/kit/Kit";
import { PlaceCard } from "../PlaceCard";
import { DestinationLocator } from "./DestinationLocator";
import styles from "../travel.module.css";

const OESCHINEN_REVIEW = {
  date: "2026-09-07",
  url: "https://www.oeschinensee.ch/en/",
  en: "Before travelling, check the operator's live trail and lift status and the reservation rules for your ticket. The direct path from the upper station to the lake takes about 20 minutes; longer panorama hikes are separate routes. Weather and closures can change your plan.",
  uk: "Перед поїздкою перевірте актуальний стан стежок і підйомника та правила бронювання для вашого квитка на сайті оператора. Прямий шлях від верхньої станції до озера займає близько 20 хвилин; довші панорамні походи — окремі маршрути. Погода й закриття можуть змінити план.",
  de: "Prüfen Sie vor der Anreise den aktuellen Weg- und Bahnstatus sowie die Reservierungsregeln für Ihr Ticket beim Betreiber. Der direkte Weg von der Bergstation zum See dauert etwa 20 Minuten; längere Panoramawanderungen sind eigene Routen. Wetter und Sperrungen können den Plan ändern.",
};

const COPY: Record<Locale, { home: string; places: string; why: string; highlights: string; plan: string; season: string; duration: string; arrival: string; tip: string; gallery: string; source: string; related: string; map: string; answer: string; applies: string; appliesValue: string; reviewed: string; official: string }> = {
  en: { home: "Home", places: "Places", why: "Why go", highlights: "What to see", plan: "Plan your visit", season: "Best time", duration: "Time needed", arrival: "Getting there", tip: "Practical tip", gallery: "See the landscape", source: "Destination facts reviewed using official Switzerland Tourism information.", related: "Continue exploring", map: "Open in Maps", answer: "Quick answer", applies: "Useful for", appliesValue: "Independent day-trip and itinerary planning", reviewed: "Last reviewed", official: "Official destination source" },
  uk: { home: "Головна", places: "Місця", why: "Чому варто поїхати", highlights: "Що подивитися", plan: "Сплануйте поїздку", season: "Коли їхати", duration: "Скільки часу", arrival: "Як дістатися", tip: "Практична порада", gallery: "Подивіться краєвид", source: "Факти про місце перевірено за офіційними матеріалами Switzerland Tourism.", related: "Продовжити подорож", map: "Відкрити на мапі", answer: "Коротка відповідь", applies: "Для кого", appliesValue: "Для самостійної одноденної поїздки або маршруту", reviewed: "Перевірено", official: "Офіційне джерело про місце" },
  de: { home: "Startseite", places: "Orte", why: "Warum hinfahren", highlights: "Was ansehen", plan: "Besuch planen", season: "Beste Zeit", duration: "Zeitbedarf", arrival: "Anreise", tip: "Praktischer Tipp", gallery: "Landschaft ansehen", source: "Fakten mit offiziellen Informationen von Schweiz Tourismus geprüft.", related: "Weiter entdecken", map: "In Maps öffnen", answer: "Kurzantwort", applies: "Geeignet für", appliesValue: "Selbstständige Tagesausflüge und Reiseplanung", reviewed: "Geprüft", official: "Offizielle Reisezielquelle" },
};

const DEPTH_COPY: Record<Locale, { guide: string; choose: string; bestFor: string; route: string; watch: string; checklist: string; sources: string; planning: string; planningBody: string; planningCta: string; cantonCta: string }> = {
  en: { guide: "In-depth guide", choose: "Choose your version of the day", bestFor: "Best for", route: "Plan", watch: "Check first", checklist: "Before leaving", sources: "Sources and review", planning: "Plan the whole trip", planningBody: "Transport, weather, maps and a backup route — one practical checklist for travelling around Switzerland.", planningCta: "Open travel planner", cantonCta: "Open canton guide" },
  uk: { guide: "Детальний путівник", choose: "Оберіть свій формат дня", bestFor: "Для кого", route: "План", watch: "Спочатку перевірте", checklist: "Перед виїздом", sources: "Джерела й перевірка", planning: "Сплануйте всю поїздку", planningBody: "Транспорт, погода, карти й запасний маршрут — один практичний чекліст для подорожей Швейцарією.", planningCta: "Відкрити планувальник", cantonCta: "Відкрити гід кантону" },
  de: { guide: "Ausführlicher Guide", choose: "Passenden Tagesplan wählen", bestFor: "Geeignet für", route: "Plan", watch: "Zuerst prüfen", checklist: "Vor der Abfahrt", sources: "Quellen und Prüfung", planning: "Ganze Reise planen", planningBody: "Verkehr, Wetter, Karten und Ersatzroute — eine praktische Checkliste für Reisen durch die Schweiz.", planningCta: "Reiseplaner öffnen", cantonCta: "Kantonsguide öffnen" },
};

const FACT_ICONS = {
  season: <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="4" stroke="currentColor" strokeWidth="1.8" /><path d="M8 3v4M16 3v4M3.5 10h17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>,
  duration: <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" /><path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  arrival: <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5.5" y="3.5" width="13" height="14" rx="4" stroke="currentColor" strokeWidth="1.8" /><path d="M5.5 11h13M9 14.5h.01M15 14.5h.01M8.5 21l2-3.5M15.5 21l-2-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>,
};

type Credit = { title: string; pageUrl: string; creator: string; license: string; licenseUrl: string };

export function generateStaticParams() {
  return ["en", "uk", "de"].flatMap((locale) => travelDestinations.map((place) => ({ locale, slug: place.slug })));
}

export async function generateMetadata({ params }: { params: { locale: string; slug: string } }): Promise<Metadata> {
  if (!isLocale(params.locale)) return {};
  const place = getTravelDestination(params.slug);
  if (!place) return {};
  const depth = getDestinationDepth(place.slug);
  const suffix = params.locale === "uk" ? "що подивитися, маршрут і поради" : params.locale === "de" ? "Sehenswürdigkeiten, Anreise und Tipps" : "things to see, route and travel tips";
  const title = depth?.seoTitle?.[params.locale] ?? `${place.title[params.locale]}: ${suffix}`;
  const description = depth?.seoDescription?.[params.locale] ?? `${place.summary[params.locale]} ${place.description[params.locale]}`.slice(0, 158);
  return {
    title,
    description,
    keywords: [place.title[params.locale], place.region[params.locale], params.locale === "uk" ? "куди поїхати у Швейцарії" : "Switzerland travel guide", params.locale === "uk" ? "що подивитися у Швейцарії" : "places to visit Switzerland"],
    alternates: buildLocaleAlternates(params.locale, `/places/${place.slug}`),
    openGraph: { title, description, url: `${BASE_URL}/${params.locale}/places/${place.slug}`, type: "article", images: [{ url: destinationImage(place), width: 1600, height: 1200, alt: place.alt[params.locale][0] }] },
    twitter: { card: "summary_large_image", title, description, images: [destinationImage(place)] },
  };
}

export default function DestinationPage({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale)) notFound();
  const place = getTravelDestination(params.slug);
  if (!place) notFound();
  const locale = params.locale;
  const copy = COPY[locale];
  const depthCopy = DEPTH_COPY[locale];
  const operatorReview = place.slug === "oeschinen-lake" ? OESCHINEN_REVIEW : null;
  const editorial = buildDestinationEditorial(place, locale);
  const depth = getDestinationDepth(place.slug);
  const faq = depth ? [...depth.faq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] })), ...(depth.route ? [] : editorial.faq)] : editorial.faq;
  const citations = Array.from(new Set([place.sourceUrl, ...(operatorReview ? [operatorReview.url] : []), ...(depth ? depth.sources.map((source) => source.url) : [])]));
  const additionalSources = depth?.sources.filter((source) => source.url !== place.sourceUrl) ?? [];
  const preferredRelated = (depth?.relatedSlugs ?? []).flatMap((slug) => {
    const destination = getTravelDestination(slug);
    return destination && destination.slug !== place.slug ? [destination] : [];
  });
  const fallbackRelated = travelDestinations.filter((item) => item.slug !== place.slug && (item.category === place.category || item.region[locale].split(" · ")[0] === place.region[locale].split(" · ")[0]));
  const related = Array.from(new Map([...preferredRelated, ...fallbackRelated].map((item) => [item.slug, item])).values()).slice(0, 3);
  const route = depth?.route?.map((step, index) => ({ number: String(index + 1).padStart(2, "0"), title: step.title[locale], text: step.text[locale] })) ?? editorial.route;
  const credits = (imageCredits as Record<string, Credit[]>)[place.slug] || [];
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "ImageGallery", name: copy.gallery, url: `${BASE_URL}/${locale}/places/${place.slug}#destination-gallery`, image: [0, 1, 2].map(index => imageObject(destinationImage(place, index), place.alt[locale][index], locale)) },
    { "@type": "TouristAttraction", name: place.title[locale], description: place.description[locale], image: [0, 1, 2].map((index) => `${BASE_URL}${destinationImage(place, index)}`), url: `${BASE_URL}/${locale}/places/${place.slug}`, geo: { "@type": "GeoCoordinates", latitude: place.coordinates.latitude, longitude: place.coordinates.longitude }, touristType: [place.category, "nature", "culture"] },
    { "@type": "WebPage", name: place.title[locale], description: place.summary[locale], url: `${BASE_URL}/${locale}/places/${place.slug}`, inLanguage: locale, primaryImageOfPage: imageObject(destinationImage(place), place.alt[locale][0], locale), ...(depth ? { dateModified: depth.reviewedAt } : {}), citation: citations, about: { "@type": "TouristAttraction", name: place.title[locale] } },
    { "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) },
  ] };

  const [titleLead, titleMark] = splitTitle(place.title[locale]);
  const range = (length: number) => `01 — ${String(length).padStart(2, "0")}`;

  return <main lang={locale} className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\u003c") }} />
    <article className={styles.shell}>
      <Breadcrumb items={[{ name: copy.home, url: `/${locale}` }, { name: copy.places, url: `/${locale}/places` }, { name: place.title[locale], url: `${BASE_URL}/${locale}/places/${place.slug}` }]} />
      <header className={styles.detailHero}>
        <Image src={destinationImage(place)} alt={place.alt[locale][0]} fill priority sizes="100vw" />
        <div className={styles.shade} />
        <div className={styles.heroCopy}>
          <p className={styles.heroChip}>{place.region[locale]} · {place.category}</p>
          <h1>{titleLead}{titleMark ? <>{" "}<br /><span className={kit.mark}>{titleMark}</span></> : null}</h1>
          <p className={styles.heroLead}>{place.summary[locale]}</p>
        </div>
      </header>
      <div className={styles.facts}>
        <div><span className={styles.factIcon} aria-hidden="true">{FACT_ICONS.season}</span><span>{copy.season}</span><strong>{place.season[locale]}</strong></div>
        <div><span className={styles.factIcon} aria-hidden="true">{FACT_ICONS.duration}</span><span>{copy.duration}</span><strong>{place.duration[locale]}</strong></div>
        <div><span className={styles.factIcon} aria-hidden="true">{FACT_ICONS.arrival}</span><span>{copy.arrival}</span><strong>{place.arrival[locale]}</strong></div>
      </div>

      <section className={styles.answerPanel} aria-labelledby="destination-short-answer">
        <div>
          <p className={styles.eyebrow}>{copy.answer}</p>
          <h2 id="destination-short-answer">{place.summary[locale]}</h2>
          <dl>
            <div><dt>{copy.applies}</dt><dd>{copy.appliesValue}</dd></div>
            <div><dt>{copy.season}</dt><dd>{place.season[locale]}</dd></div>
            <div><dt>{copy.duration}</dt><dd>{place.duration[locale]}</dd></div>
          </dl>
        </div>
        <a href={place.sourceUrl} target="_blank" rel="noreferrer noopener"><span className={styles.answerArrow} aria-hidden="true"><ArrowUpRight /></span><span>{copy.official}</span><strong>Switzerland Tourism</strong></a>
      </section>

      {operatorReview && <section className={styles.experience}>
        <p className={styles.eyebrow}>{copy.tip}</p>
        <div><h2>{copy.plan}</h2><p>{operatorReview[locale]}</p><p className={styles.reviewMeta}><a href={operatorReview.url} target="_blank" rel="noreferrer noopener">Oeschinensee ↗</a> · {copy.reviewed}: <time dateTime={operatorReview.date}>{operatorReview.date}</time></p></div>
      </section>}

      <div className={styles.body}>
        <div className={styles.prose}><h2>{copy.why}</h2><p>{place.description[locale]}</p><p>{place.whyVisit[locale]}</p><h2>{copy.highlights}</h2><ul className={styles.highlights}>{place.highlights[locale].map((item) => <li key={item}><span aria-hidden="true">↗</span> {item}</li>)}</ul></div>
        <aside className={styles.aside}><p className={styles.eyebrow}>{copy.plan}</p><h2>{place.title[locale]}</h2><dl><div><dt>{copy.season}</dt><dd>{place.season[locale]}</dd></div><div><dt>{copy.duration}</dt><dd>{place.duration[locale]}</dd></div><div><dt>{copy.arrival}</dt><dd>{place.arrival[locale]}</dd></div><div><dt>{copy.tip}</dt><dd>{place.tip[locale]}</dd></div></dl><a className={styles.mapLink} href={`https://www.google.com/maps/search/?api=1&query=${place.coordinates.latitude},${place.coordinates.longitude}`} target="_blank" rel="noreferrer noopener">{copy.map} ↗</a></aside>
      </div>

      <section className={styles.experience}><p className={styles.eyebrow}>{place.region[locale]}</p><div><h2>{editorial.labels.experience}</h2><p>{editorial.experience}</p></div></section>

      {depth ? <section className={`${kit.section} ${styles.depthGuide}`} aria-labelledby="destination-depth-title">
        <SectionHead kicker={depthCopy.guide} title={place.title[locale]} sub={depth.lead[locale]} id="destination-depth-title" />
        <div className={styles.depthChapters}>{depth.sections.map((section, index) => <article key={section.title[locale]}>
          <span>0{index + 1}</span><h3>{section.title[locale]}</h3><div>{section.paragraphs[locale].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </article>)}</div>
      </section> : null}

      {depth ? <section className={`${kit.section} ${styles.tripOptions}`} aria-labelledby="trip-options-title">
        <SectionHead kicker="01 — 03" title={depthCopy.choose} id="trip-options-title" />
        <div className={styles.optionGrid}>{depth.options.map((option, index) => <article key={option.title[locale]} data-tone={index === 0 ? "dark" : undefined}><span>0{index + 1}</span><h3>{option.title[locale]}</h3><dl><div><dt>{depthCopy.bestFor}</dt><dd>{option.bestFor[locale]}</dd></div><div><dt>{depthCopy.route}</dt><dd>{option.plan[locale]}</dd></div><div><dt>{depthCopy.watch}</dt><dd>{option.watch[locale]}</dd></div></dl></article>)}</div>
      </section> : null}
      <DestinationLocator locale={locale} title={place.title[locale]} region={place.region[locale]} latitude={place.coordinates.latitude} longitude={place.coordinates.longitude} />

      <section className={`${kit.section} ${styles.routeSection}`}>
        <SectionHead kicker={range(route.length)} title={editorial.labels.route} sub={editorial.labels.routeIntro} />
        <ol className={styles.routeGrid}>{route.map((step) => <li key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      </section>

      <section id="destination-gallery" className={`${kit.section} ${styles.gallerySection}`}><p className={styles.eyebrow}>{copy.gallery}</p><div className={styles.gallery}>{[1, 2].map((index) => <figure key={index}><Image src={destinationImage(place, index)} alt={place.alt[locale][index]} fill sizes="(max-width: 900px) 100vw, 60vw" /><figcaption>{place.alt[locale][index]}</figcaption></figure>)}</div></section>

      <section className={`${kit.section} ${styles.prepare}`}>
        <SectionHead kicker={range(editorial.preparation.length)} title={editorial.labels.prepare} sub={editorial.labels.prepareIntro} />
        <div className={styles.prepareGrid}>{editorial.preparation.map((item, index) => <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>

      {depth ? <section className={`${kit.section} ${styles.depthChecklist}`} aria-labelledby="depth-checklist-title"><div><p className={styles.eyebrow}>{range(depth.checklist[locale].length)}</p><DisplayTitle title={depthCopy.checklist} id="depth-checklist-title" /></div><ol>{depth.checklist[locale].map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol></section> : null}

      <section className={`${kit.section} ${kit.faq}`}><div><p className={styles.eyebrow}>FAQ</p><DisplayTitle title={editorial.labels.faq} /></div><div className={kit.faqList}>{faq.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>

      <aside className={styles.planningBridge}><div><h2>{depthCopy.planning}</h2><p>{depthCopy.planningBody}</p></div><div className={styles.planningActions}><Link href={`/${locale}/planning`}>{depthCopy.planningCta} ↗</Link>{place.cantonGuideSlug ? <Link href={`/${locale}/guides/${place.cantonGuideSlug}`}>{depthCopy.cantonCta} ↗</Link> : null}</div></aside>

      <section className={styles.source} aria-labelledby="destination-sources-title"><p id="destination-sources-title">{depth ? `${depthCopy.sources}: ${depth.reviewedAt}.` : copy.source}</p><div className={styles.sourceLinks}><a href={place.sourceUrl} target="_blank" rel="noreferrer noopener">Switzerland Tourism ↗</a>{additionalSources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer noopener">{source.name} ↗</a>)}</div>{credits.length ? <span className={styles.credits}>Images: {credits.map((credit, index) => <a key={credit.pageUrl} href={credit.pageUrl} target="_blank" rel="noreferrer noopener">{credit.creator} · {credit.license}{index < credits.length - 1 ? ", " : ""}</a>)}</span> : null}</section>
      {related.length ? <section className={`${kit.section} ${styles.related}`}><SectionHead title={copy.related} more={{ href: `/${locale}/places`, label: copy.places }} /><div className={styles.relatedGrid}>{related.map((item) => <PlaceCard key={item.slug} place={item} locale={locale} openLabel={copy.related} summary={false} headingAs="h3" sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />)}</div></section> : null}
    </article>
  </main>;
}
