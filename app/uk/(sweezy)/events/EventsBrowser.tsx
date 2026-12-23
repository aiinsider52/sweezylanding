"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { COUNTRIES, plural, type CountryCode } from "../../../../lib/site/config";
import {
  DATE_RANGES,
  EVENT_CATEGORIES,
  EVENT_CITIES,
  dateWindow,
  distanceKm,
  eventInWindow,
  findCity,
  normalizeCityName,
  type DateRange,
  type SiteEvent,
} from "../../../../lib/site/events";
import { isChristmasMarket, isUkrainianChristmas, matchesSeason, type SeasonFilter } from "../../../../lib/site/season";
import season from "../../../components/season/season.module.css";
import { EventRow } from "./_shared/EventRow";
import styles from "./events.module.css";

type Filters = {
  country: "" | CountryCode;
  city: string;
  radius: number;
  category: string;
  range: DateRange;
  free: boolean;
  season: SeasonFilter;
};

const DEFAULTS: Filters = { country: "", city: "", radius: 0, category: "", range: "all", free: false, season: "" };
const RADII = [0, 10, 25, 50, 100];

function readQuery(search: string): Filters {
  const params = new URLSearchParams(search);
  const country = params.get("country")?.toUpperCase() ?? "";
  const radius = Number(params.get("radius"));
  const range = params.get("date") ?? "all";
  const category = params.get("category") ?? "";
  const seasonParam = params.get("season") ?? "";
  return {
    country: COUNTRIES.some((item) => item.code === country) ? (country as CountryCode) : "",
    city: (params.get("city") ?? "").slice(0, 80),
    radius: RADII.includes(radius) ? radius : 0,
    category: EVENT_CATEGORIES.some((item) => item.value === category) ? category : "",
    range: DATE_RANGES.some((item) => item.value === range) ? (range as DateRange) : "all",
    free: params.get("free") === "1",
    season: seasonParam === "markets" || seasonParam === "ukr" ? seasonParam : "",
  };
}

function writeQuery(filters: Filters) {
  const params = new URLSearchParams();
  if (filters.country) params.set("country", filters.country.toLowerCase());
  if (filters.city) params.set("city", filters.city);
  if (filters.city && filters.radius) params.set("radius", String(filters.radius));
  if (filters.category) params.set("category", filters.category);
  if (filters.range !== "all") params.set("date", filters.range);
  if (filters.free) params.set("free", "1");
  if (filters.season) params.set("season", filters.season);
  const query = params.toString();
  const url = `${window.location.pathname}${query ? `?${query}` : ""}`;
  window.history.replaceState(window.history.state, "", url);
}

function matchesCity(event: SiteEvent, filters: Filters) {
  const input = filters.city.trim();
  if (!input) return true;
  const selected = findCity(input);
  const eventCity = findCity(event.city);
  if (selected && filters.radius > 0) {
    if (eventCity) return distanceKm(selected, eventCity) <= filters.radius;
    return normalizeCityName(event.city) === normalizeCityName(input);
  }
  if (selected && eventCity) return selected === eventCity;
  return normalizeCityName(event.city) === normalizeCityName(input);
}

export function EventsBrowser({ events, pinnedIds }: { events: SiteEvent[]; pinnedIds: string[] }) {
  const [filters, setFilters] = useState<Filters>(DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setFilters(readQuery(window.location.search));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) writeQuery(filters);
  }, [filters, ready]);

  const update = <K extends keyof Filters>(key: K, value: Filters[K]) => setFilters((current) => ({ ...current, [key]: value }));

  const cityOptions = useMemo(
    () => EVENT_CITIES.filter((city) => !filters.country || city.country === filters.country),
    [filters.country],
  );

  const visible = useMemo(() => {
    const range = dateWindow(filters.range);
    const list = events.filter(
      (event) =>
        (!filters.country || event.country_code === filters.country) &&
        (!filters.category || event.category === filters.category) &&
        (!filters.free || event.is_free) &&
        matchesSeason(event, filters.season) &&
        eventInWindow(event, range) &&
        matchesCity(event, filters),
    );
    if (!filters.city.trim() || pinnedIds.length === 0) return list;
    const pinned = list.filter((event) => pinnedIds.includes(event.id));
    return [...pinned, ...list.filter((event) => !pinnedIds.includes(event.id))];
  }, [events, filters, pinnedIds]);

  const festive = useMemo(
    () => ({ markets: events.filter(isChristmasMarket).length, ukr: events.filter(isUkrainianChristmas).length }),
    [events],
  );
  const seasonChips: { value: SeasonFilter; label: string; count: number }[] = [
    { value: "", label: "Усі", count: events.length },
    { value: "markets", label: "Ярмарки", count: festive.markets },
    { value: "ukr", label: "Українське Різдво", count: festive.ukr },
  ].filter((chip) => chip.value === "" || chip.count > 0) as { value: SeasonFilter; label: string; count: number }[];

  const knownCity = findCity(filters.city);
  const isFiltered = JSON.stringify(filters) !== JSON.stringify(DEFAULTS);

  if (events.length === 0) {
    return (
      <section className={styles.empty} aria-labelledby="events-empty-title">
        <p className={styles.emptyNumber} aria-hidden="true">0</p>
        <h2 id="events-empty-title" className={styles.emptyTitle}>Запланованих подій поки немає</h2>
        <p className={styles.emptyText}>
          Ми щойно відкрили афішу. Додай свою зустріч, курс чи консультацію — після перевірки командою Sweezy подія
          з’явиться тут і в застосунку.
        </p>
        <div className={styles.emptyActions}>
          <Link href="/uk/events/add" className={styles.submit}>Додати подію</Link>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Список подій">
      {festive.markets + festive.ukr > 0 ? (
        <div className={`${styles.seasonBar} ${season.gate}`}>
          <p className={styles.seasonLabel} id="season-filter-label">Святковий сезон</p>
          <div className={styles.seasonChips} role="group" aria-labelledby="season-filter-label">
            {seasonChips.map((chip) => (
              <button
                key={chip.value || "all"}
                type="button"
                className={styles.seasonChip}
                aria-pressed={filters.season === chip.value}
                onClick={() => update("season", chip.value)}
              >
                {chip.label} <span>{chip.count}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
      <form className={styles.filters} role="search" aria-label="Фільтри подій" onSubmit={(event) => event.preventDefault()}>
        <div className={styles.filterGrid}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="f-country">Країна</label>
            <select
              id="f-country"
              className={styles.select}
              value={filters.country}
              onChange={(event) => update("country", event.target.value as Filters["country"])}
            >
              <option value="">Усі країни</option>
              {COUNTRIES.map((country) => (
                <option key={country.code} value={country.code}>{country.name}</option>
              ))}
            </select>
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="f-city">Місто</label>
            <input
              id="f-city"
              className={styles.input}
              list="f-city-options"
              value={filters.city}
              placeholder="Наприклад, Zürich"
              autoComplete="off"
              onChange={(event) => update("city", event.target.value)}
            />
            <datalist id="f-city-options">
              {cityOptions.map((city) => (
                <option key={city.name} value={city.name}>{city.uk}</option>
              ))}
            </datalist>
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="f-radius">Радіус</label>
            <select
              id="f-radius"
              className={styles.select}
              value={filters.radius}
              disabled={!knownCity}
              aria-describedby={!knownCity ? "f-radius-hint" : undefined}
              onChange={(event) => update("radius", Number(event.target.value))}
            >
              {RADII.map((radius) => (
                <option key={radius} value={radius}>{radius === 0 ? "Лише це місто" : `До ${radius} км`}</option>
              ))}
            </select>
            {!knownCity ? <span id="f-radius-hint" className={styles.hint}>Оберіть місто зі списку</span> : null}
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="f-category">Категорія</label>
            <select id="f-category" className={styles.select} value={filters.category} onChange={(event) => update("category", event.target.value)}>
              <option value="">Усі категорії</option>
              {EVENT_CATEGORIES.map((category) => (
                <option key={category.value} value={category.value}>{category.label}</option>
              ))}
            </select>
          </div>
          <div className={`${styles.field} ${styles.filterWide}`}>
            <label className={styles.label} htmlFor="f-date">Дата</label>
            <select id="f-date" className={styles.select} value={filters.range} onChange={(event) => update("range", event.target.value as DateRange)}>
              {DATE_RANGES.map((range) => (
                <option key={range.value} value={range.value}>{range.label}</option>
              ))}
            </select>
          </div>
        </div>
        <div className={styles.filterFoot}>
          <label className={styles.toggle}>
            <input type="checkbox" checked={filters.free} onChange={(event) => update("free", event.target.checked)} />
            Лише безкоштовні
          </label>
          <p className={styles.resultCount} aria-live="polite">
            {visible.length} {plural(visible.length, ["подія", "події", "подій"])}
          </p>
          {isFiltered ? (
            <button type="button" className={styles.linkButton} onClick={() => setFilters(DEFAULTS)}>
              Скинути фільтри
            </button>
          ) : null}
        </div>
      </form>

      {visible.length ? (
        <ol className={styles.list} role="list">
          {visible.map((event) => (
            <EventRow
              key={event.id}
              event={event}
              promoted={filters.city.trim() && pinnedIds.includes(event.id) ? "city-pin" : undefined}
            />
          ))}
        </ol>
      ) : (
        <div className={styles.empty}>
          <h2 className={styles.emptyTitle}>За цими фільтрами подій немає</h2>
          <p className={styles.emptyText}>Спробуйте ширший радіус, іншу дату або іншу країну.</p>
          <div className={styles.emptyActions}>
            <button type="button" className={styles.submit} onClick={() => setFilters(DEFAULTS)}>
              Скинути фільтри
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
