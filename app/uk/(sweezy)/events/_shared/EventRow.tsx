import Image from "next/image";
import { ArrowUpRight, CalendarBlank, Clock, MapPin, SealCheck } from "@phosphor-icons/react/dist/ssr";
import {
  categoryLabel,
  eventDateParts,
  eventPhoto,
  eventRangeLabel,
  findCity,
  isMultiDay,
  isRunning,
  safeWebsite,
  type SiteEvent,
} from "../../../../../lib/site/events";
import styles from "../events.module.css";

export function EventRow({ event, promoted }: { event: SiteEvent; promoted?: "featured" | "city-pin" }) {
  const multiDay = isMultiDay(event);
  const running = isRunning(event);
  // A running market shows the day it closes; everything else shows the day it starts.
  const leafDate = eventDateParts(running && event.ends_at ? event.ends_at : event.starts_at);
  const start = eventDateParts(event.starts_at);
  const city = findCity(event.city);
  const cityLabel = city ? city.uk : event.city;
  const place = [cityLabel, event.venue_name].filter(Boolean).join(" · ");
  const price = event.is_free ? "Безкоштовно" : event.price_info;
  const website = safeWebsite(event);
  const photo = eventPhoto(event);
  // Curated markets are listed by Sweezy, not organised by it.
  const organizer = event.organizer_name?.trim().toLowerCase() === "sweezy" ? "" : event.organizer_name;

  return (
    <li className={styles.row} id={`event-${event.id}`}>
      <time
        className={`${styles.dateBlock} ${running ? styles.dateRunning : ""}`}
        dateTime={running && event.ends_at ? event.ends_at : event.starts_at}
        suppressHydrationWarning
      >
        <span className={styles.leafHead}>{running ? "до" : leafDate.month}</span>
        <span className={styles.day}>{leafDate.day}</span>
        <span className={styles.weekday}>{running ? leafDate.month : leafDate.weekday}</span>
      </time>
      <div className={styles.body}>
        {photo ? (
          <figure className={styles.photo}>
            <Image src={photo} alt="" width={1600} height={1000} sizes="(max-width: 760px) 100vw, 640px" loading="lazy" />
            {event.image_credit ? <figcaption>Фото: {event.image_credit}</figcaption> : null}
          </figure>
        ) : null}
        <p className={styles.tags}>
          {promoted ? <span className={styles.promoTag}>{promoted === "featured" ? "Рекомендуємо" : "Закріплено"}</span> : null}
          {running ? <span className={styles.liveTag} suppressHydrationWarning>Вже триває</span> : null}
          <span>{categoryLabel(event.category)}</span>
          <span>{event.country_code}</span>
        </p>
        <h3 className={styles.eventTitle}>{event.title}</h3>
        <p className={styles.meta}>
          {multiDay ? (
            <span><CalendarBlank size={16} weight="bold" aria-hidden="true" />{eventRangeLabel(event)}</span>
          ) : (
            <span><Clock size={16} weight="bold" aria-hidden="true" />{start.time}</span>
          )}
          {place ? <span><MapPin size={16} weight="bold" aria-hidden="true" />{place}</span> : null}
          {price ? <span className={event.is_free ? styles.free : undefined}>{price}</span> : null}
        </p>
        {event.address ? <p className={styles.organizer}>{event.address}</p> : null}
        {organizer ? (
          <p className={styles.organizer}>
            Організатор: {organizer}
            {event.is_verified ? (
              <span> · <SealCheck size={15} weight="fill" aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} /> перевірений</span>
            ) : null}
          </p>
        ) : null}
        {event.description || website ? (
          <div className={styles.rowActions}>
            {website ? (
              <a href={website} className={styles.siteLink} target="_blank" rel="noopener noreferrer">
                Офіційний сайт <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </a>
            ) : null}
            {event.description ? (
              <details className={styles.details}>
                <summary>{multiDay ? "Години та вхід" : "Опис події"}</summary>
                <p>{event.description}</p>
              </details>
            ) : null}
          </div>
        ) : null}
      </div>
    </li>
  );
}
