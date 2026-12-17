import Link from "next/link";
import type { Locale } from "../../../lib/i18n";
import { FACEBOOK_COMMUNITY_URL, TELEGRAM_URL } from "../../../lib/links";
import { SweezyCompanion } from "../SweezyCompanion";
import styles from "./home.module.css";

const COPY = {
  en: {
    eyebrow: "SWEEZY / TELEGRAM + FACEBOOK",
    title: "Questions move faster when people answer.",
    body: "Join Sweezy newcomers and Ukrainians in Switzerland. Follow updates, exchange practical experience and stay connected beyond the app.",
    telegram: "Join Telegram",
    facebook: "Join Facebook group",
    details: "Explore community",
  },
  uk: {
    eyebrow: "SWEEZY / TELEGRAM + FACEBOOK",
    title: "Питання вирішуються швидше разом.",
    body: "Приєднуйтесь до українців і новоприбулих у Швейцарії. Стежте за оновленнями, обмінюйтеся практичним досвідом і залишайтеся на зв’язку поза застосунком.",
    telegram: "Перейти в Telegram",
    facebook: "Відкрити Facebook-групу",
    details: "Про спільноту",
  },
  de: {
    eyebrow: "SWEEZY / TELEGRAM + FACEBOOK",
    title: "Gemeinsam werden Fragen schneller klar.",
    body: "Vernetzen Sie sich mit Neuankömmlingen und Menschen aus der Ukraine in der Schweiz. Folgen Sie Updates und teilen Sie praktische Erfahrungen.",
    telegram: "Telegram öffnen",
    facebook: "Facebook-Gruppe öffnen",
    details: "Community entdecken",
  },
} as const;

export function CommunityBanner({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  return (
    <section className={styles.section} aria-labelledby="community-banner-title">
      <div className={styles.community}>
        <div className={styles.communityCard}>
          <div>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h2 id="community-banner-title" className={styles.bannerTitle}>{copy.title}</h2>
            <p className={styles.bannerBody}>{copy.body}</p>
          </div>
          <Link href={`/${locale}/community`} className={styles.more}>{copy.details} ↗</Link>
          <SweezyCompanion locale={locale} pose="home-community" className={styles.communityArt} sizes="190px" />
        </div>
        <div className={styles.channels}>
          <a className={styles.channel} href={TELEGRAM_URL} data-placement="home-community" target="_blank" rel="noreferrer noopener"><span><small>Telegram</small><strong>{copy.telegram}</strong></span><i aria-hidden="true">↗</i></a>
          <a className={styles.channel} href={FACEBOOK_COMMUNITY_URL} data-placement="home-community" target="_blank" rel="noreferrer noopener"><span><small>Facebook</small><strong>{copy.facebook}</strong></span><i aria-hidden="true">↗</i></a>
        </div>
      </div>
    </section>
  );
}
