import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "../../../../../components/kit/Kit";
import { Breadcrumbs, Disclaimer, JsonLd, PageHero, SectionHead, kit } from "../../../_components/ui";
import { LETTER_TEMPLATES, getTemplate } from "../../../../../../lib/site/letters";
import { COUNTRIES } from "../../../../../../lib/site/config";
import { ToolCta } from "../../_components/ToolCta";
import { webAppJsonLd } from "../../_lib/jsonld";
import { LetterGenerator } from "../LetterGenerator";
import tools from "../../tools.module.css";
import styles from "../page.module.css";
import { DEFAULT_OG_IMAGE } from "../../../../../../lib/social";

export const dynamicParams = false;

export function generateStaticParams() {
  return LETTER_TEMPLATES.map((template) => ({ template: template.slug }));
}

export function generateMetadata({ params }: { params: { template: string } }): Metadata {
  const template = getTemplate(params.template);
  if (!template) return {};
  const path = `/uk/tools/letters/${template.slug}`;
  return {
    title: template.title,
    description: template.description,
    alternates: { canonical: path },
    openGraph: {
    images: [DEFAULT_OG_IMAGE], title: template.title, description: template.description, url: path },
  };
}

export default function LetterTemplatePage({ params }: { params: { template: string } }) {
  const template = getTemplate(params.template);
  if (!template || template.slug !== params.template) notFound();
  const path = `/uk/tools/letters/${template.slug}`;
  const others = LETTER_TEMPLATES.filter((item) => item.id !== template.id);

  return (
    <div className={`wrap ${tools.page}`}>
      <div className={`${tools.crumbs} no-print`}>
        <Breadcrumbs
          items={[
            { name: "Головна", href: "/uk" },
            { name: "Інструменти", href: "/uk/tools" },
            { name: "Лист німецькою", href: "/uk/tools/letters" },
            { name: template.label, href: path },
          ]}
        />
      </div>
      <JsonLd data={webAppJsonLd({ name: template.title, path, description: template.description })} />

      <PageHero
        kicker={<span lang="de">{template.german}</span>}
        title={[template.label, "німецькою"]}
        lead={template.intro}
      />

      <LetterGenerator initialTemplate={template.id} />

      <section className={tools.section} aria-labelledby="rules">
        <SectionHead id="rules" title="Що варто знати" />
        <div className={styles.typeList}>
          {COUNTRIES.map((country) => (
            <div key={country.code} className={`${kit.tile} ${styles.typeLink} ${styles.tipCard}`}>
              <span className={styles.tipHead}>
                <span className={styles.typeCode}>{country.code}</span>
                <span className={styles.typeTitle}>{country.name}</span>
              </span>
              <ul className={styles.typeText}>
                {template.tips[country.code].map((tip) => <li key={tip}>{tip}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={tools.section} aria-labelledby="other-letters">
        <SectionHead id="other-letters" title="Інші листи" href="/uk/tools/letters" linkLabel="Усі листи" />
        <ul role="list" className={styles.typeList}>
          {others.map((item) => (
            <li key={item.id}>
              <Link href={`/uk/tools/letters/${item.slug}`} className={`${kit.tile} ${styles.typeLink} ${styles.typeShort}`}>
                <span className={kit.tileTop}>
                  <span className={styles.typeGerman} lang="de">{item.german}</span>
                  <span className={kit.tileArrow} aria-hidden="true"><ArrowUpRight /></span>
                </span>
                <span className={styles.typeTitle}>{item.label}</span>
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
        cta={`letters-${template.slug}-app-store`}
      />
    </div>
  );
}
