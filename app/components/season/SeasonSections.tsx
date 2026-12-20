import { APP_STORE_URL } from "../../../lib/links";
import { newYearNumber } from "../../../lib/site/season";
import { DisplayTitle } from "../home/LandingPage";
import home from "../home/home.module.css";
import { FestiveSnow } from "./FestiveSnow";
import { NewYearCountdown } from "./NewYearCountdown";
import { SeasonHolidayPicker } from "./SeasonHolidayPicker";
import styles from "./season.module.css";

/** «Що зачинено на свята»: 24 December – 6 January for CH, DE and AT. Shown only in the festive season. */
export function SeasonHolidaysSection() {
  return (
    <section id="svyata" className={`${home.section} ${styles.gate}`} aria-labelledby="season-holidays-title">
      <div className={home.head}>
        <div>
          <p className={home.kicker}>Свята · 24 грудня — 6 січня</p>
          <DisplayTitle id="season-holidays-title" title={["Що зачинено", "на свята"]} />
        </div>
        <p className={home.sub}>Коли не працюють установи, банки й магазини у Швейцарії, Німеччині та Австрії. Плануй візити й покупки заздалегідь.</p>
      </div>
      <SeasonHolidayPicker />
    </section>
  );
}

/** Black «З Новим …» block with a live countdown. Shown only in the festive season. */
export function NewYearSection() {
  const year = newYearNumber();
  return (
    <section className={`${home.section} ${styles.gate}`} aria-labelledby="new-year-title">
      <div className={styles.newYear}>
        <FestiveSnow sparse />
        <NewYearCountdown />
        <div>
          <h2 id="new-year-title" className={styles.newYearTitle}>
            З Новим <br />
            <span>{year}</span>
          </h2>
          <p className={styles.newYearText}>Плануй рік у застосунку: строки, документи й нагадування в одному місці.</p>
          <a className={styles.newYearCta} href={APP_STORE_URL} target="_blank" rel="noreferrer noopener" data-cta="app-store-new-year">
            Завантажити для iPhone
          </a>
        </div>
      </div>
    </section>
  );
}
