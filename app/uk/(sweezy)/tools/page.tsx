import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Calculator, CalendarBlank, Envelope, Receipt } from "@phosphor-icons/react/dist/ssr";
import { ArrowUpRight, Chevron } from "../../../components/kit/Kit";
import { Breadcrumbs, Disclaimer, JsonLd, PageHero, SectionHead, kit } from "../_components/ui";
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

/** Same glyph for a tool everywhere on the page. */
function toolIcon(href: string | undefined, size: number): ReactNode {
  if (!href) return <Receipt size={size} weight="bold" />;
  if (href.includes("/letters")) return <Envelope size={size} weight="bold" />;
  if (href.includes("/holidays")) return <CalendarBlank size={size} weight="bold" />;
  return <Calculator size={size} weight="bold" />;
}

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
        title={["Інструменти", "для щоденних справ"]}
        lead="Працюють у браузері й безкоштовно. Дані, які ви вводите, нікуди не надсилаються."
      />

      <ol role="list" className={styles.toolList}>
        {TOOLS.map((tool, index) => {
          const body = (
            <>
              <span className={kit.tileTop}>
                <span className={kit.tileIcon} aria-hidden="true">{toolIcon(tool.href, 22)}</span>
                <span className={kit.tileIndex} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              </span>
              <span className={kit.tileTitle}>{tool.soon ? `Скоро: ${tool.title}` : tool.title}</span>
              <span className={kit.tileText}>{tool.text}</span>
              <span className={styles.toolFoot}>
                <span className={styles.chips}>
                  {tool.countries.map((code) => (
                    <span key={code} className={styles.chip}>{code}</span>
                  ))}
                </span>
                {tool.soon ? null : <span className={kit.tileArrow} aria-hidden="true"><ArrowUpRight /></span>}
              </span>
            </>
          );
          return (
            <li key={tool.title} className={styles.toolRow}>
              {tool.href ? (
                <Link href={tool.href} className={`${kit.tile} ${styles.toolTile}`} data-tone={index === 0 ? "dark" : "soft"}>{body}</Link>
              ) : (
                <div className={`${kit.tile} ${styles.toolTile} ${styles.toolSoon}`}>{body}</div>
              )}
            </li>
          );
        })}
      </ol>

      <section className={styles.section} aria-labelledby="by-country">
        <SectionHead id="by-country" title="За країною" />
        <div className={styles.byCountry}>
          {BY_COUNTRY.map((country) => (
            <div key={country.code} className={styles.countryCol}>
              <h3><span className={styles.countryCode}>{country.code}</span>{country.name}</h3>
              <ul role="list">
                {country.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.countryLink}>
                      <span className={kit.rowIcon} aria-hidden="true">{toolIcon(link.href, 18)}</span>
                      <span className={styles.countryLinkText}>{link.label}</span>
                      <Chevron />
                    </Link>
                  </li>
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
