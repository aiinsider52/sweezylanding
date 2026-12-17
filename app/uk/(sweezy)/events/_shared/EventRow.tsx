import { Clock, MapPin, SealCheck } from "@phosphor-icons/react/dist/ssr";
import { categoryLabel, eventDateParts, findCity, type SiteEvent } from "../../../../../lib/site/events";
import styles from "../events.module.css";

export function EventRow({ event, promoted }: { event: SiteEvent; promoted?: "featured" | "city-pin" }) {
  const date = eventDateParts(event.starts_at);
  const city = findCity(event.city);
  const cityLabel = city ? city.uk : event.city;
  const place = [cityLabel, event.venue_name].filter(Boolean).join(" · ");
  const price = event.is_free ? "Безкоштовно" : event.price_info;

  return (
    <li className={styles.row} id={`event-${event.id}`}>
      <time className={styles.dateBlock} dateTime={event.starts_at}>
        <span className={styles.day}>{date.day}</span>
        <span className={styles.month}>{date.month}</span>
        <span className={styles.weekday}>{date.weekday}</span>
      </time>
      <div className={styles.body}>
        <p className={styles.tags}>
          {promoted ? <span className={styles.promoTag}>{promoted === "featured" ? "Рекомендуємо" : "Закріплено"}</span> : null}
          <span>{categoryLabel(event.category)}</span>
          <span>{event.country_code}</span>
        </p>
        <h3 className={styles.eventTitle}>{event.title}</h3>
        <p className={styles.meta}>
          <span><Clock size={16} weight="bold" aria-hidden="true" />{date.time}</span>
          {place ? <span><MapPin size={16} weight="bold" aria-hidden="true" />{place}</span> : null}
          {price ? <span className={event.is_free ? styles.free : undefined}>{price}</span> : null}
        </p>
        {event.address ? <p className={styles.organizer}>{event.address}</p> : null}
        <p className={styles.organizer}>
          Організатор: {event.organizer_name}
          {event.is_verified ? (
            <span> · <SealCheck size={15} weight="fill" aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} /> перевірений</span>
          ) : null}
        </p>
        {event.description ? (
          <details className={styles.details}>
            <summary>Опис події</summary>
            <p>{event.description}</p>
          </details>
        ) : null}
      </div>
    </li>
  );
}
