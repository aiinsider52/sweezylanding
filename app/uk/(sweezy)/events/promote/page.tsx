import type { Metadata } from "next";
import { DisplayTitle } from "../../../../components/kit/Kit";
import { Breadcrumbs, JsonLd, PageHero } from "../../_components/ui";
import { PromotionForm } from "./PromotionForm";
import styles from "../events.module.css";
import { DEFAULT_OG_IMAGE } from "../../../../../lib/social";

const TITLE = "Просування події в афіші Sweezy";
const DESCRIPTION =
  "Слот «Рекомендуємо» над афішею або закріп у вашому місті. Від 19 CHF / 19 € за тиждень, оплата за рахунком.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/uk/events/promote" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: "/uk/events/promote", type: "website", locale: "uk_UA" },
};

const FAQ = [
  {
    q: "Скільки коштує просування?",
    a: "Від 19 CHF у Швейцарії або 19 € у Німеччині та Австрії за тиждень. Остаточну ціну називаємо в листі до оплати: вона залежить від формату й кількості тижнів.",
  },
  {
    q: "Як оплатити?",
    a: "Після підтвердження надсилаємо рахунок на ваш email. Розміщення починається після оплати.",
  },
  {
    q: "Чи позначається просування?",
    a: "Так. Оплачені події мають позначку «Рекомендуємо» або «Закріплено», а слот над афішею підписаний як реклама.",
  },
  {
    q: "Чи можна просувати будь-яку подію?",
    a: "Лише публічні події, які пройшли модерацію в афіші. Якщо подія не відповідає правилам афіші, ми відмовимо й рахунок не виставлятимемо.",
  },
];

export default function PromotePage() {
  return (
    <div className={`wrap ${styles.page}`}>
      <Breadcrumbs
        items={[
          { name: "Головна", href: "/uk" },
          { name: "Події", href: "/uk/events" },
          { name: "Просування", href: "/uk/events/promote" },
        ]}
      />
      <PageHero
        kicker="Для організаторів"
        title={["Більше людей", "на вашій події"]}
        lead="Покажіть подію першою українцям у Швейцарії, Німеччині та Австрії. Заявка за дві хвилини, оплата за рахунком."
      />

      <section className={styles.plans} aria-label="Формати просування">
        <div className={styles.plan}>
          <h2 className={styles.planName}>Рекомендуємо</h2>
          <p className={styles.planPrice}><span>від 19 CHF / 19 €</span> за тиждень</p>
          <p className={styles.planText}>
            Одна подія в слоті над усією афішею, для всіх відвідувачів з усіх трьох країн. Позначка «Рекомендуємо» та
            підпис «Реклама».
          </p>
        </div>
        <div className={styles.plan}>
          <h2 className={styles.planName}>Закріп у місті</h2>
          <p className={styles.planPrice}><span>від 19 CHF / 19 €</span> за тиждень</p>
          <p className={styles.planText}>
            Подія стоїть першою в списку, коли люди шукають події у вашому місті або поруч. Позначка «Закріплено».
          </p>
        </div>
      </section>

      <div className={styles.formLayout}>
        <PromotionForm />
        <aside className={styles.aside} aria-labelledby="promote-how">
          <h2 id="promote-how" className="kicker">Як це працює</h2>
          <ol className={styles.steps}>
            <li>
              <div>
                <p className={styles.stepTitle}>Заявка</p>
                <p className={styles.stepText}>Оберіть формат, тижні й залиште email.</p>
              </div>
            </li>
            <li>
              <div>
                <p className={styles.stepTitle}>Підтвердження й рахунок</p>
                <p className={styles.stepText}>Перевіряємо подію та вільні тижні, надсилаємо ціну й рахунок.</p>
              </div>
            </li>
            <li>
              <div>
                <p className={styles.stepTitle}>Розміщення</p>
                <p className={styles.stepText}>Після оплати подія з’являється в обраному слоті на вказаний строк.</p>
              </div>
            </li>
          </ol>
        </aside>
      </div>

      <section className={styles.faq} aria-labelledby="promote-faq">
        <DisplayTitle id="promote-faq" title="Питання" />
        <div className={styles.faqList}>
          {FAQ.map((item) => (
            <details key={item.q} className={styles.faqItem}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
        }}
      />
    </div>
  );
}
