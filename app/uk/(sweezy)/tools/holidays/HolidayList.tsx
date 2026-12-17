import type { CountryCode } from "../../../../../lib/site/config";
import { SCOPE_HINT, SCOPE_LABEL, weekdayUk, type Holiday, type HolidayScope } from "../../../../../lib/site/holidays";
import styles from "./holidays.module.css";

const MONTHS_SHORT = ["січ", "лют", "бер", "квіт", "трав", "черв", "лип", "серп", "вер", "жовт", "лист", "груд"];

export function HolidayList({ holidays, country, today }: { holidays: Holiday[]; country: CountryCode; today?: string }) {
  return (
    <ol role="list" className={styles.list}>
      {holidays.map((holiday) => {
        const date = new Date(`${holiday.date}T00:00:00Z`);
        const past = today ? holiday.date < today : false;
        return (
          <li key={`${holiday.id}-${holiday.date}`} className={`${styles.row} ${past ? styles.past : ""}`}>
            <time dateTime={holiday.date} className={styles.date}>
              <span className={styles.day}>{date.getUTCDate()}</span>
              <span className={styles.month}>{MONTHS_SHORT[date.getUTCMonth()]}</span>
            </time>
            <div className={styles.info}>
              <span className={styles.name}>{holiday.uk}</span>
              <span className={styles.meta}>
                <span lang="de">{holiday.de}</span> · {weekdayUk(holiday.date)}
              </span>
              {holiday.note ? <span className={styles.note}>{holiday.note}</span> : null}
            </div>
            <span className={`${styles.badge} ${styles[`scope_${holiday.scope}`]}`} title={SCOPE_HINT[holiday.scope]}>
              {SCOPE_LABEL[holiday.scope](country)}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

const LEGEND_ORDER: HolidayScope[] = ["national", "regional", "customary", "half", "partial", "observance"];

export function ScopeLegend({ country }: { country: CountryCode }) {
  const scopes = country === "CH" ? LEGEND_ORDER.filter((scope) => scope !== "observance") : country === "AT" ? (["national", "observance"] as HolidayScope[]) : (["national", "regional", "partial"] as HolidayScope[]);
  return (
    <dl className={styles.legend}>
      {scopes.map((scope) => (
        <div key={scope} className={styles.legendItem}>
          <dt><span className={`${styles.badge} ${styles[`scope_${scope}`]}`}>{SCOPE_LABEL[scope](country)}</span></dt>
          <dd>{SCOPE_HINT[scope]}</dd>
        </div>
      ))}
    </dl>
  );
}
