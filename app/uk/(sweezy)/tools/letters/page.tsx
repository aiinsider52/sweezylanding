import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "../../../../components/kit/Kit";
import { Breadcrumbs, Disclaimer, JsonLd, PageHero, SectionHead, kit } from "../../_components/ui";
import { LETTER_TEMPLATES } from "../../../../../lib/site/letters";
import { ToolCta } from "../_components/ToolCta";
import { webAppJsonLd } from "../_lib/jsonld";
import { LetterGenerator } from "./LetterGenerator";
import tools from "../tools.module.css";
import styles from "./page.module.css";
import { DEFAULT_OG_IMAGE } from "../../../../../lib/social";

const DESCRIPTION =
  "Генератор листів німецькою: звільнення, розірвання оренди, відмова від договору (Handy, Fitness), Widerspruch. Для Швейцарії, Німеччини й Австрії. Готовий текст і PDF.";

export const metadata: Metadata = {
  title: "Лист німецькою: генератор Kündigung і Widerspruch",
  description: DESCRIPTION,
  alternates: { canonical: "/uk/tools/letters" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: "Лист німецькою — Sweezy", description: DESCRIPTION, url: "/uk/tools/letters" },
};

export default function LettersPage() {
  return (
    <div className={`wrap ${tools.page}`}>
      <div className={`${tools.crumbs} no-print`}>
        <Breadcrumbs items={[{ name: "Головна", href: "/uk" }, { name: "Інструменти", href: "/uk/tools" }, { name: "Лист німецькою", href: "/uk/tools/letters" }]} />
      </div>
      <JsonLd data={webAppJsonLd({ name: "Генератор листів німецькою", path: "/uk/tools/letters", description: DESCRIPTION })} />

      <PageHero
        kicker="Інструменти · CH · DE · AT"
        title={["Лист", "німецькою"]}
        lead="Оберіть тип листа й країну, заповніть поля з українськими підказками — і отримаєте готовий текст німецькою. Скопіюйте його або збережіть як PDF для друку."
      />

      <LetterGenerator />

      <section className={tools.section} aria-labelledby="letter-types">
        <SectionHead id="letter-types" title="Окремо про кожен лист" />
        <ul role="list" className={styles.typeList}>
          {LETTER_TEMPLATES.map((template, index) => (
            <li key={template.id}>
              <Link href={`/uk/tools/letters/${template.slug}`} className={`${kit.tile} ${styles.typeLink}`} data-tone={index === 0 ? "dark" : "soft"}>
                <span className={kit.tileTop}>
                  <span className={styles.typeGerman} lang="de">{template.german}</span>
                  <span className={kit.tileArrow} aria-hidden="true"><ArrowUpRight /></span>
                </span>
                <span className={styles.typeTitle}>{template.label}</span>
                <span className={styles.typeText}>{template.intro}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className={tools.section}>
        <Disclaimer>Орієнтовний шаблон, не юридична консультація. Перевірте строки й вимоги у своєму договорі або рішенні.</Disclaimer>
      </div>

      <ToolCta
        title="Більше шаблонів — у застосунку"
        text="У Sweezy є листи для установ, банку, школи й лікаря — з готовим PDF."
        cta="letters-app-store"
      />
    </div>
  );
}
