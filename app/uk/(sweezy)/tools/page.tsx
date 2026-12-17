import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Breadcrumbs, Disclaimer, JsonLd, PageHero, SectionHead } from "../_components/ui";
import { ToolCta } from "./_components/ToolCta";
import { webAppJsonLd } from "./_lib/jsonld";
import styles from "./tools.module.css";
import { DEFAULT_OG_IMAGE } from "../../../../lib/social";

const DESCRIPTION =
  "Безкоштовні інструменти українською: генератор листів німецькою, свята за кантоном і землею, калькулятор Freibetrag для Jobcenter. Швейцарія, Німеччина, Австрія.";

export const metadata: Metadata = {
  title: "Інструменти: лист німецькою, свята, Freibetrag",
  description: DESCRIPTION,
  alternates: { canonical: "/uk/tools" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: "Інструменти Sweezy", description: DESCRIPTION, url: "/uk/tools" },
};

type Tool = { href?: string; title: string; text: string; countries: string[]; soon?: boolean };

const TOOLS: Tool[] = [
  {
    href: "/uk/tools/letters",
    title: "Лист німецькою",
    text: "Звільнення, розірвання оренди, відмова від договору, заперечення на рішення установи. Заповнюєш поля — отримуєш готовий текст і PDF для друку.",
    countries: ["CH", "DE", "AT"],
  },
  {
    href: "/uk/tools/holidays",
    title: "Свята за кантоном і землею",
    text: "Офіційні вихідні для 26 кантонів Швейцарії, 16 земель Німеччини та 9 земель Австрії на цей і наступний рік.",
    countries: ["CH", "DE", "AT"],
  },
  {
    href: "/uk/tools/freibetrag",
    title: "Калькулятор Freibetrag",
    text: "Яку частину зарплати Jobcenter не враховує при розрахунку Bürgergeld (§ 11b SGB II).",
    countries: ["DE"],
  },
  {
    title: "Розбір Lohnabrechnung / Lohnausweis",
    text: "Пояснення кожного рядка розрахункового листка зарплати.",
    countries: ["CH"],
    soon: true,
  },
];

const BY_COUNTRY = [
  {
    code: "CH",
    name: "Швейцарія",
    links: [
      { href: "/uk/tools/letters?c=CH", label: "Лист німецькою" },
      { href: "/uk/tools/holidays#ch", label: "Свята 26 кантонів" },
    ],
  },
  {
    code: "DE",
    name: "Німеччина",
    links: [
      { href: "/uk/tools/letters?c=DE", label: "Лист німецькою" },
      { href: "/uk/tools/holidays#de", label: "Свята 16 земель" },
      { href: "/uk/tools/freibetrag", label: "Калькулятор Freibetrag" },
    ],
  },
  {
    code: "AT",
    name: "Австрія",
    links: [
      { href: "/uk/tools/letters?c=AT", label: "Лист німецькою" },
      { href: "/uk/tools/holidays#at", label: "Свята 9 земель" },
    ],
  },
];

export default function ToolsPage() {
  return (
    <div className={`wrap ${styles.page}`}>
      <div className={styles.crumbs}>
        <Breadcrumbs items={[{ name: "Головна", href: "/uk" }, { name: "Інструменти", href: "/uk/tools" }]} />
      </div>
      <JsonLd data={webAppJsonLd({ name: "Інструменти Sweezy", path: "/uk/tools", description: DESCRIPTION })} />

      <PageHero
        kicker="Швейцарія · Німеччина · Австрія"
        title={<>Інструменти <span className="mark">для щоденних справ</span></>}
        lead="Працюють у браузері й безкоштовно. Дані, які ви вводите, нікуди не надсилаються."
      />

      <ol role="list" className={styles.toolList}>
        {TOOLS.map((tool, index) => {
          const body = (
            <>
              <span className={styles.toolNum} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className={styles.toolBody}>
                <span className={styles.toolTitle}>{tool.soon ? `Скоро: ${tool.title}` : tool.title}</span>
                <span className={styles.toolText}>{tool.text}</span>
                <span className={styles.chips}>
                  {tool.countries.map((code) => (
                    <span key={code} className={`${styles.chip} ${tool.soon ? styles.chipSoon : ""}`}>{code}</span>
                  ))}
                </span>
              </span>
              {tool.soon ? <span /> : <ArrowRight className={styles.toolArrow} size={24} weight="bold" aria-hidden="true" />}
            </>
          );
          return (
            <li key={tool.title} className={styles.toolRow}>
              {tool.href ? (
                <Link href={tool.href} className={styles.toolLink}>{body}</Link>
              ) : (
                <div className={styles.toolSoon}>{body}</div>
              )}
            </li>
          );
        })}
      </ol>

      <section className={styles.section} aria-labelledby="by-country">
        <SectionHead title={<span id="by-country">За країною</span>} />
        <div className={styles.byCountry}>
          {BY_COUNTRY.map((country) => (
            <div key={country.code} className={styles.countryCol}>
              <h3><span className={styles.countryCode}>{country.code}</span>{country.name}</h3>
              <ul role="list">
                {country.links.map((link) => (
                  <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className={styles.section}>
        <Disclaimer />
      </div>

      <ToolCta
        title="Ці інструменти є і в застосунку"
        text="У Sweezy листи, свята й калькулятори завжди під рукою, разом із покроковим планом для твоєї країни."
        cta="tools-hub-app-store"
      />
    </div>
  );
}
