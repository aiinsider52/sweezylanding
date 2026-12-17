import type { Metadata } from "next";
import { Breadcrumbs, Disclaimer, JsonLd, PageHero, SectionHead } from "../../_components/ui";
import { SGB2_11B_URL } from "../../../../../lib/site/freibetrag";
import { ToolCta } from "../_components/ToolCta";
import { webAppJsonLd } from "../_lib/jsonld";
import { FreibetragCalculator } from "./FreibetragCalculator";
import tools from "../tools.module.css";
import styles from "./page.module.css";
import { DEFAULT_OG_IMAGE } from "../../../../../lib/social";

const DESCRIPTION =
  "Калькулятор Freibetrag для Bürgergeld (§ 11b SGB II): скільки із зарплати залишиться вам, а скільки Jobcenter зарахує як дохід. Українською, з розбивкою.";

export const metadata: Metadata = {
  title: "Калькулятор Freibetrag Jobcenter (§ 11b SGB II) українською",
  description: DESCRIPTION,
  alternates: { canonical: "/uk/tools/freibetrag" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: "Калькулятор Freibetrag — Sweezy", description: DESCRIPTION, url: "/uk/tools/freibetrag" },
};

export default function FreibetragPage() {
  return (
    <div className={`wrap ${tools.page}`}>
      <div className={tools.crumbs}>
        <Breadcrumbs items={[{ name: "Головна", href: "/uk" }, { name: "Інструменти", href: "/uk/tools" }, { name: "Freibetrag", href: "/uk/tools/freibetrag" }]} />
      </div>
      <JsonLd data={webAppJsonLd({ name: "Калькулятор Freibetrag (§ 11b SGB II)", path: "/uk/tools/freibetrag", description: DESCRIPTION })} />

      <PageHero
        kicker="Німеччина · Bürgergeld · Jobcenter"
        title={["Скільки зарплати", "залишиться"]}
        lead="Якщо ви отримуєте Bürgergeld і працюєте, Jobcenter не враховує частину зарплати — це Freibetrag. Введіть брутто й нетто з розрахункового листка."
      />

      <FreibetragCalculator />

      <section className={tools.section} aria-labelledby="how">
        <SectionHead id="how" title="Як рахується" />
        <div className={styles.how}>
          <ol className={styles.steps}>
            <li><strong>100 €</strong> — базова сума, яку не враховують ніколи (Grundfreibetrag). Вона покриває страхування, транспорт та інші витрати на роботу.</li>
            <li><strong>20%</strong> від частини брутто між 100 і 520 €.</li>
            <li><strong>30%</strong> від частини брутто між 520 і 1000 €.</li>
            <li><strong>10%</strong> від частини брутто між 1000 і 1200 € — або до 1500 €, якщо у вас є неповнолітня дитина.</li>
            <li>Jobcenter бере ваше <strong>нетто</strong>, віднімає Freibetrag — і на решту зменшує Bürgergeld.</li>
          </ol>
          <ul className={styles.notes}>
            <li>Якщо брутто понад 400 € і ваші реальні витрати на роботу (страхування, проїзд тощо) більші за 100 €, їх можна довести й відняти замість 100 €.</li>
            <li>Для молоді до 25 років, яка навчається в школі, університеті чи на Ausbildung, діють окремі правила (§ 11b Abs. 2b SGB II).</li>
            <li>
              Розрахунок за чинною редакцією{" "}
              <a href={SGB2_11B_URL} rel="noopener noreferrer" target="_blank">§ 11b SGB II</a> станом на 17.12.2026. Правила Bürgergeld планують змінити реформою — перевіряйте актуальні суми в Jobcenter.
            </li>
          </ul>
        </div>
      </section>

      <div className={tools.section}>
        <Disclaimer />
      </div>

      <ToolCta
        title="Калькулятори виплат — у застосунку"
        text="У Sweezy можна перевірити, на які виплати ви маєте право в Німеччині, Швейцарії чи Австрії."
        cta="freibetrag-app-store"
      />
    </div>
  );
}
