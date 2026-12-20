"use client";

import { useMemo, useState } from "react";
import { CalendarPlus } from "@phosphor-icons/react";
import { COUNTRIES, type CountryCode } from "../../../lib/site/config";
import { weekdayUk } from "../../../lib/site/holidays";
import { seasonCalendar, seasonDays, type SeasonDayStatus } from "../../../lib/site/season";
import styles from "./season.module.css";

const STATUS_LABEL: Record<SeasonDayStatus, string> = { off: "Вихідний", short: "Скорочений день", partial: "Частково" };
const MONTH_SHORT = ["січ", "лют", "бер", "квіт", "трав", "черв", "лип", "серп", "вер", "жовт", "лист", "груд"];

export function SeasonHolidayPicker({ initial = "CH" }: { initial?: CountryCode }) {
  const [country, setCountry] = useState<CountryCode>(initial);
  const days = useMemo(() => seasonDays(country), [country]);
  const countryName = COUNTRIES.find((item) => item.code === country)?.name ?? country;

  const download = () => {
    const blob = new Blob([seasonCalendar(country, countryName, days)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `sweezy-svyata-${country.toLowerCase()}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <>
      <div className={styles.switch} role="group" aria-label="Країна">
        {COUNTRIES.map((item) => (
          <button key={item.code} type="button" aria-pressed={item.code === country} onClick={() => setCountry(item.code)}>
            {item.name}
          </button>
        ))}
      </div>

      <ul className={styles.days} role="list" aria-live="polite">
        {days.map((day) => {
          const date = new Date(`${day.date}T00:00:00Z`);
          return (
            <li key={`${day.date}-${day.name}`} className={styles.day}>
              <p className={styles.dayDate}>
                <strong>{date.getUTCDate()}</strong>
                <span>{MONTH_SHORT[date.getUTCMonth()]}</span>
                <span>{weekdayUk(day.date)}</span>
              </p>
              <div className={styles.dayBody}>
                <div className={styles.dayHead}>
                  <h3>{day.name}</h3>
                  <span className={styles.status} data-status={day.status}>{STATUS_LABEL[day.status]}</span>
                </div>
                <p>{day.note}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className={styles.holidayFoot}>
        <button type="button" className={styles.calendarButton} onClick={download}>
          <CalendarPlus size={19} weight="bold" aria-hidden="true" />
          Додати в календар
        </button>
        <p className={styles.footNote}>
          Години конкретної установи чи магазину можуть відрізнятися — перевір на їхньому сайті. Свята твого кантону чи землі на весь рік —{" "}
          <a href="/uk/tools/holidays">у календарі свят</a>.
        </p>
      </div>
    </>
  );
}
