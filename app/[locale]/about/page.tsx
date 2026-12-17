import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildLocaleAlternates, BASE_URL } from "../../../lib/alternates";
import { isLocale } from "../../../lib/blog";
import type { Locale } from "../../../lib/i18n";
import { JsonLd } from "../../components/seo/JsonLd";
import { Bank } from "@phosphor-icons/react/dist/ssr";
import { SweezyCompanion } from "../../components/SweezyCompanion";
import { DisplayTitle, PageHead, Row, SectionHead, kit } from "../../components/kit/Kit";
import styles from "./about.module.css";

type AboutCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  missionTitle: string;
  mission: string;
  processTitle: string;
  process: Array<{ title: string; body: string }>;
  sourcesTitle: string;
  sourcesIntro: string;
  correctionTitle: string;
  correction: string;
  disclaimerTitle: string;
  disclaimer: string;
  back: string;
};

const COPY: Record<Locale, AboutCopy> = {
  en: {
    metaTitle: "About Sweezy & Editorial Standards",
    metaDescription:
      "How Sweezy researches, reviews and updates practical guidance for newcomers to Switzerland.",
    eyebrow: "ABOUT SWEEZY",
    title: "Useful guidance needs visible standards.",
    intro:
      "Sweezy helps newcomers turn Swiss administration into clear next steps. Our website supports orientation; the app helps people organize those steps around their situation.",
    missionTitle: "Our editorial mission",
    mission:
      "We publish practical guidance for people moving to and living in Switzerland. Content should answer a real task, explain local differences, and show when a federal, cantonal or municipal authority must make the final decision.",
    processTitle: "How we work",
    process: [
      { title: "Research", body: "We start with official federal, cantonal and municipal information, then structure it around the questions newcomers face." },
      { title: "Review", body: "We check deadlines, terminology and jurisdiction. Material changes receive an updated review date." },
      { title: "Clarity", body: "We separate general orientation from rules that depend on nationality, permit, canton or municipality." },
      { title: "Maintenance", body: "Time-sensitive guides are reviewed when authorities publish meaningful changes. We do not change dates only to make pages look fresh." },
    ],
    sourcesTitle: "Primary sources",
    sourcesIntro: "Common starting points for our research include:",
    correctionTitle: "Corrections",
    correction:
      "Found an outdated rule or unclear statement? Send the page URL and supporting source to our support team. We review substantive corrections and update the page date when content changes.",
    disclaimerTitle: "Scope",
    disclaimer:
      "Sweezy provides general information, not legal, tax, financial or medical advice. Requirements can vary by person and location. Confirm important decisions with the responsible authority or a qualified professional.",
    back: "Back to Sweezy",
  },
  uk: {
    metaTitle: "Про Sweezy та редакційні стандарти",
    metaDescription:
      "Як Sweezy досліджує, перевіряє й оновлює практичні матеріали для новоприбулих у Швейцарії.",
    eyebrow: "ПРО SWEEZY",
    title: "Корисні рекомендації потребують видимих стандартів.",
    intro:
      "Sweezy допомагає новоприбулим перетворити швейцарську адміністрацію на зрозумілі наступні кроки. Сайт дає орієнтири, а застосунок допомагає впорядкувати дії під вашу ситуацію.",
    missionTitle: "Наша редакційна місія",
    mission:
      "Ми публікуємо практичні матеріали для людей, які переїжджають до Швейцарії або вже живуть тут. Кожен матеріал має вирішувати конкретне завдання, пояснювати місцеві відмінності й показувати, коли остаточне рішення приймає федеральний, кантональний або муніципальний орган.",
    processTitle: "Як ми працюємо",
    process: [
      { title: "Дослідження", body: "Починаємо з офіційної інформації федерації, кантонів і громад, потім структуруємо її навколо питань новоприбулих." },
      { title: "Перевірка", body: "Перевіряємо строки, терміни та компетенції органів. Після суттєвих змін оновлюємо дату перевірки." },
      { title: "Ясність", body: "Відокремлюємо загальні орієнтири від правил, що залежать від громадянства, дозволу, кантону чи громади." },
      { title: "Оновлення", body: "Переглядаємо чутливі до часу гіди після важливих змін у джерелах. Не змінюємо дати лише заради видимої свіжості." },
    ],
    sourcesTitle: "Першоджерела",
    sourcesIntro: "Серед базових джерел для досліджень:",
    correctionTitle: "Виправлення",
    correction:
      "Знайшли застаріле правило або неточне формулювання? Надішліть URL сторінки та підтверджувальне джерело команді підтримки. Ми перевіримо суттєве виправлення й оновимо дату сторінки після зміни змісту.",
    disclaimerTitle: "Межі відповідальності",
    disclaimer:
      "Sweezy надає загальну інформацію, а не юридичну, податкову, фінансову чи медичну консультацію. Вимоги залежать від людини й місця. Важливі рішення підтверджуйте у відповідальному органі або кваліфікованого фахівця.",
    back: "Назад до Sweezy",
  },
  de: {
    metaTitle: "Über Sweezy & redaktionelle Standards",
    metaDescription:
      "Wie Sweezy praktische Informationen für Neuzuzüger in der Schweiz recherchiert, prüft und aktualisiert.",
    eyebrow: "ÜBER SWEEZY",
    title: "Nützliche Orientierung braucht sichtbare Standards.",
    intro:
      "Sweezy hilft Neuzuzügern, Schweizer Administration in klare nächste Schritte zu übersetzen. Die Website bietet Orientierung; die App ordnet Aufgaben passend zur persönlichen Situation.",
    missionTitle: "Unsere redaktionelle Mission",
    mission:
      "Wir veröffentlichen praktische Inhalte für Menschen, die in die Schweiz ziehen oder bereits hier leben. Jeder Beitrag soll eine konkrete Aufgabe lösen, lokale Unterschiede erklären und zeigen, wann eine Bundes-, Kantons- oder Gemeindebehörde endgültig entscheidet.",
    processTitle: "So arbeiten wir",
    process: [
      { title: "Recherche", body: "Wir beginnen mit offiziellen Informationen von Bund, Kantonen und Gemeinden und strukturieren sie entlang realer Fragen von Neuzuzügern." },
      { title: "Prüfung", body: "Wir prüfen Fristen, Begriffe und Zuständigkeiten. Nach wesentlichen Änderungen aktualisieren wir das Prüfdatum." },
      { title: "Klarheit", body: "Wir trennen allgemeine Orientierung von Regeln, die von Nationalität, Bewilligung, Kanton oder Gemeinde abhängen." },
      { title: "Pflege", body: "Zeitkritische Ratgeber prüfen wir nach relevanten Änderungen offizieller Stellen. Daten ändern wir nicht nur, damit Seiten frischer wirken." },
    ],
    sourcesTitle: "Primärquellen",
    sourcesIntro: "Zu den üblichen Ausgangspunkten unserer Recherche gehören:",
    correctionTitle: "Korrekturen",
    correction:
      "Eine veraltete Regel oder unklare Aussage gefunden? Senden Sie die Seiten-URL und eine belastbare Quelle an unser Support-Team. Wir prüfen substanzielle Korrekturen und aktualisieren das Seitendatum nach einer Inhaltsänderung.",
    disclaimerTitle: "Geltungsbereich",
    disclaimer:
      "Sweezy bietet allgemeine Informationen, keine Rechts-, Steuer-, Finanz- oder Medizinberatung. Anforderungen unterscheiden sich je nach Person und Ort. Bestätigen Sie wichtige Entscheidungen bei der zuständigen Behörde oder einer qualifizierten Fachperson.",
    back: "Zurück zu Sweezy",
  },
};

const OFFICIAL_SOURCES = [
  { name: "ch.ch — Swiss authorities online", href: "https://www.ch.ch/" },
  { name: "SEM — State Secretariat for Migration", href: "https://www.sem.admin.ch/" },
  { name: "FOPH — Federal Office of Public Health", href: "https://www.bag.admin.ch/" },
  { name: "FSO — Federal Statistical Office", href: "https://www.bfs.admin.ch/" },
];

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "uk" }, { locale: "de" }];
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  if (!isLocale(params.locale)) return {};
  const copy = COPY[params.locale];
  const canonicalUrl = `${BASE_URL}/${params.locale}/about`;

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: buildLocaleAlternates(params.locale, "/about"),
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: canonicalUrl,
      siteName: "Sweezy",
      type: "website",
      locale: params.locale === "uk" ? "uk_UA" : params.locale === "de" ? "de_DE" : "en_US",
    },
  };
}

export default function AboutPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const copy = COPY[locale];
  const canonicalUrl = `${BASE_URL}/${locale}/about`;
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: copy.metaTitle,
    description: copy.metaDescription,
    url: canonicalUrl,
    inLanguage: locale,
    about: {
      "@type": "Organization",
      name: "Sweezy",
      url: BASE_URL,
    },
  };

  return (
    <main lang={locale} className={kit.page}>
      <JsonLd data={aboutSchema} />
      <article>
        <Link href={`/${locale}`} className={styles.back}>
          ← {copy.back}
        </Link>

        <PageHead kicker={copy.eyebrow} title={copy.title} sub={copy.intro} />

        <section className={kit.section}>
          <div className={styles.mission}>
            <div className={styles.missionCopy}>
              <DisplayTitle title={copy.missionTitle} />
              <p>{copy.mission}</p>
            </div>
            <SweezyCompanion locale={locale} pose="about" className={styles.companion} />
          </div>
        </section>

        <section className={kit.section} aria-labelledby="about-team-title">
          <div className={styles.team}>
            <div>
              <p className={styles.teamKicker}>SWEEZY / TEAM</p>
              <DisplayTitle id="about-team-title" className={styles.teamTitle} title={locale === "uk" ? "Люди за Sweezy" : locale === "de" ? "Die Menschen hinter Sweezy" : "The people behind Sweezy"} />
              <p>{locale === "uk" ? "Владислав Каташ та Юлія Антонишин — засновники Sweezy. Познайомтеся з командою та нашим персонажем Джоном." : locale === "de" ? "Vladyslav Katash und Yuliia Antonyshyn stehen hinter Sweezy. Lernen Sie die Gründer und unsere Figur John kennen." : "Vladyslav Katash and Yuliia Antonyshyn are the founders of Sweezy. Meet the team and our character John."}</p>
            </div>
            <Link href={`/${locale}/authors/sweezy-team`} className={kit.btnLime}>{locale === "uk" ? "Познайомитися з командою" : locale === "de" ? "Das Team kennenlernen" : "Meet the team"} →</Link>
          </div>
        </section>

        <section className={kit.section} aria-labelledby="about-process-title">
          <SectionHead title={copy.processTitle} id="about-process-title" />
          <ul className={`${kit.grid4} ${styles.process}`}>
            {copy.process.map((item, index) => (
              <li key={item.title}>
                <article className={kit.tile} data-tone={index === 0 ? "dark" : "soft"}>
                  <span className={kit.tileTop}>
                    <span className={`${kit.tileIndex} ${styles.index}`}>{String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <h3 className={kit.tileTitle}>{item.title}</h3>
                  <p className={kit.tileText}>{item.body}</p>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section className={kit.section} aria-labelledby="about-sources-title">
          <SectionHead title={copy.sourcesTitle} sub={copy.sourcesIntro} id="about-sources-title" />
          <ul className={kit.rows}>
            {OFFICIAL_SOURCES.map((source) => (
              <li key={source.href}>
                <Row
                  href={source.href}
                  external
                  icon={<Bank size={19} weight="bold" />}
                  title={source.name}
                  text={new URL(source.href).hostname.replace(/^www\./, "")}
                />
              </li>
            ))}
          </ul>
        </section>

        <section className={kit.section}>
          <div className={`${kit.grid2} ${styles.cards}`}>
            <div className={kit.card}>
              <h2>{copy.correctionTitle}</h2>
              <p>{copy.correction}</p>
              <div className={kit.actions}>
                <Link href="/support" className={kit.btnDark}>
                  Support →
                </Link>
              </div>
            </div>
            <div className={kit.card}>
              <h2>{copy.disclaimerTitle}</h2>
              <p>{copy.disclaimer}</p>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
