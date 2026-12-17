import type { Metadata } from "next";
import { Breadcrumbs, PageHero } from "../../_components/ui";
import { EventSubmitForm } from "./EventSubmitForm";
import styles from "../events.module.css";
import { DEFAULT_OG_IMAGE } from "../../../../../lib/social";

const TITLE = "Додати подію в афішу";
const DESCRIPTION =
  "Розкажіть про українську подію у Швейцарії, Німеччині чи Австрії. Додавання безкоштовне, публікація після модерації командою Sweezy.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/uk/events/add" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: "/uk/events/add", type: "website", locale: "uk_UA" },
};

export default function AddEventPage() {
  return (
    <div className={`wrap ${styles.page}`}>
      <Breadcrumbs
        items={[
          { name: "Головна", href: "/uk" },
          { name: "Події", href: "/uk/events" },
          { name: "Додати подію", href: "/uk/events/add" },
        ]}
      />
      <PageHero
        kicker="Афіша · безкоштовно"
        title={<>Додати <span className="mark">подію</span></>}
        lead="Зустріч громади, курс, консультація, концерт чи свято для дітей — заповніть форму, і ми опублікуємо подію після перевірки."
      />
      <div className={styles.formLayout}>
        <EventSubmitForm />
        <aside className={styles.aside} aria-labelledby="add-how">
          <h2 id="add-how" className="kicker">Як це працює</h2>
          <ol className={styles.steps}>
            <li>
              <div>
                <p className={styles.stepTitle}>Ви надсилаєте форму</p>
                <p className={styles.stepText}>Email і телефон бачить лише команда Sweezy, на сайті їх не показуємо.</p>
              </div>
            </li>
            <li>
              <div>
                <p className={styles.stepTitle}>Ми перевіряємо подію</p>
                <p className={styles.stepText}>Дату, місце й організатора. Якщо чогось бракує, напишемо вам.</p>
              </div>
            </li>
            <li>
              <div>
                <p className={styles.stepTitle}>Подія в афіші</p>
                <p className={styles.stepText}>Після публікації її видно на сайті й у застосунку Sweezy.</p>
              </div>
            </li>
          </ol>
          <p className={styles.note}>
            В афіші — лише публічні події з відомим організатором.
          </p>
        </aside>
      </div>
    </div>
  );
}
