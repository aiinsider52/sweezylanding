import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { absoluteUrl } from "../../../../lib/site/config";
import { activePromotions, getAllEvents, findCity, type SiteEvent } from "../../../../lib/site/events";
import { AppStoreButton, Breadcrumbs, ButtonLink, JsonLd, PageHero } from "../_components/ui";
import { EventsBrowser } from "./EventsBrowser";
import { EventRow } from "./_shared/EventRow";
import styles from "./events.module.css";
import { DEFAULT_OG_IMAGE } from "../../../../lib/social";

export const revalidate = 600;

const TITLE = "Українські події у Швейцарії, Німеччині та Австрії";
const DESCRIPTION =
  "Афіша української громади: зустрічі, курси, консультації, свята й події для дітей у Швейцарії, Німеччині та Австрії. Фільтри за містом, радіусом, датою та категорією.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/uk/events", languages: { uk: "/uk/events", "x-default": "/uk/events" } },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: "/uk/events", type: "website", locale: "uk_UA" },
};

function eventJsonLd(event: SiteEvent) {
  const city = findCity(event.city);
  const data: Record<string, unknown> = {
    "@type": "Event",
    name: event.title,
    description: event.description,
    startDate: event.starts_at,
    ...(event.ends_at ? { endDate: event.ends_at } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    inLanguage: "uk",
    url: absoluteUrl(`/uk/events#event-${event.id}`),
    location: {
      "@type": "Place",
      name: event.venue_name || (city?.name ?? event.city),
      address: {
        "@type": "PostalAddress",
        ...(event.address ? { streetAddress: event.address } : {}),
        addressLocality: city?.name ?? event.city,
        addressCountry: event.country_code,
      },
    },
    organizer: { "@type": "Organization", name: event.organizer_name },
  };
  if (event.is_free) {
    data.isAccessibleForFree = true;
    data.offers = { "@type": "Offer", price: 0, priceCurrency: event.currency_code || "CHF", url: absoluteUrl(`/uk/events#event-${event.id}`) };
  }
  return data;
}

export default async function EventsPage() {
  const events = await getAllEvents();
  const promotions = activePromotions();
  const featured = promotions
    .filter((promotion) => promotion.kind === "featured")
    .map((promotion) => events.find((event) => event.id === promotion.eventId))
    .filter((event): event is SiteEvent => Boolean(event));
  const pinnedIds = promotions.filter((promotion) => promotion.kind === "city-pin").map((promotion) => promotion.eventId);

  return (
    <div className={`wrap ${styles.page}`}>
      <Breadcrumbs items={[{ name: "Головна", href: "/uk" }, { name: "Події", href: "/uk/events" }]} />
      <PageHero
        kicker="Афіша · Швейцарія · Німеччина · Австрія"
        title={<>Події <span className="mark">поруч</span> із тобою</>}
        lead="Зустрічі громади, курси, консультації, свята й події для дітей. Кожну подію перевіряє команда Sweezy перед публікацією."
      >
        <div className={styles.heroActions}>
          <ButtonLink href="/uk/events/add">Додати подію</ButtonLink>
          <ButtonLink href="/uk/events/promote" variant="outline">Просувати подію</ButtonLink>
        </div>
      </PageHero>

      <section className={styles.featured} aria-labelledby="featured-title">
        <div className={styles.featuredLabel}>
          <h2 id="featured-title" className="kicker">Рекомендуємо</h2>
          {featured.length ? <span className={styles.adTag}>Реклама</span> : null}
        </div>
        {featured.length ? (
          <ol className={`${styles.list} ${styles.featuredList}`} role="list">
            {featured.map((event) => <EventRow key={event.id} event={event} promoted="featured" />)}
          </ol>
        ) : (
          <Link href="/uk/events/promote" className={styles.houseSlot}>
            <p className={styles.houseTitle}>
              Тут може бути <em>ваша подія</em>
            </p>
            <div className={styles.houseCtaWrap}>
              <p className={styles.houseText}>
                Місце над афішею для однієї події. Від 19 CHF / 19 € за тиждень, оплата за рахунком.
              </p>
              <span className={styles.houseCta}>
                Подати заявку <ArrowRight size={18} weight="bold" aria-hidden="true" />
              </span>
            </div>
          </Link>
        )}
      </section>

      <EventsBrowser events={events} pinnedIds={pinnedIds} />

      <section className={styles.ctaBand} aria-labelledby="events-cta-title">
        <div>
          <h2 id="events-cta-title" className={styles.ctaTitle}>
            Організовуєш <span className="mark">подію?</span>
          </h2>
          <p className={styles.ctaText}>
            Додай її безкоштовно: після модерації подія з’явиться на сайті та в застосунку Sweezy.
          </p>
        </div>
        <div className={styles.ctaActions}>
          <ButtonLink href="/uk/events/add" variant="lime">Додати подію</ButtonLink>
          <AppStoreButton cta="events-app-store" label="Афіша в застосунку" />
        </div>
      </section>
      <p className={styles.note} style={{ marginTop: 24 }}>
        Sweezy не є організатором подій. За зміст, ціни та проведення відповідають організатори.
      </p>

      {events.length ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: TITLE,
            itemListElement: events.map((event, index) => ({ "@type": "ListItem", position: index + 1, item: eventJsonLd(event) })),
          }}
        />
      ) : null}
    </div>
  );
}
