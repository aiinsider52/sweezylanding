import Image from "next/image";
import { AppleLogo } from "@phosphor-icons/react/dist/ssr";
import type { Locale } from "../../lib/i18n";
import { appStoreLink } from "../../lib/links";
import { kit } from "./kit/Kit";
import styles from "./AppCta.module.css";

type Pitch = { title: string; text: string };
type PitchKey = "letters" | "work" | "business" | "market" | "season" | "plan";

/** Only what the free app does today. Limits: backend METERED_FEATURES (3 letters, 3 CV actions, 3 application kits). */
const PITCHES: Record<Locale, Record<PitchKey, Pitch>> = {
  uk: {
    letters: { title: "Прийшов лист німецькою?", text: "Відскануйте його в Sweezy: застосунок пояснить, про що лист, що зробити й до якого числа. Три листи безкоштовно." },
    work: { title: "Шукаєте роботу?", text: "Зберіть CV у PDF, підготуйте лист під вакансію й потренуйте співбесіду німецькою. Перші спроби безкоштовні." },
    business: { title: "Маєте свою справу?", text: "Створіть сторінку бізнесу в Sweezy: клієнти побачать послуги, напишуть і запишуться. Почати можна безкоштовно." },
    market: { title: "Потрібен майстер чи порада?", text: "У Sweezy є маркет послуг, речей і подій. Продавцю можна написати просто в застосунку." },
    season: { title: "Куди поїхати на вихідних?", text: "Відкрийте в Sweezy карту й розділ «Відкрий Швейцарію»: оберіть місце, збережіть його та прокладіть маршрут." },
    plan: { title: "Ваш план після переїзду", text: "Sweezy збирає кроки, строки й документи в один список і нагадує про найближче." },
  },
  en: {
    letters: { title: "Got a letter in German?", text: "Scan it in Sweezy: the app tells you what it is about, what to do and by when. Three letters are free." },
    work: { title: "Looking for a job?", text: "Build a CV as a PDF, prepare a letter for the job and practise the interview in German. The first tries are free." },
    business: { title: "Running a business?", text: "Create a business page in Sweezy: customers see your services, write to you and book. It is free to start." },
    market: { title: "Need someone local?", text: "Sweezy has a market for services, things and events. You can message the seller in the app." },
    season: { title: "Where to this weekend?", text: "Open the map and “Discover Switzerland” in Sweezy: pick a place, save it and get directions." },
    plan: { title: "Your plan after the move", text: "Sweezy keeps your steps, deadlines and documents in one list and reminds you what comes next." },
  },
  de: {
    letters: { title: "Ein Brief vom Amt?", text: "Scannen Sie ihn mit Sweezy: Die App erklärt, worum es geht, was zu tun ist und bis wann. Drei Briefe sind gratis." },
    work: { title: "Auf Stellensuche?", text: "Lebenslauf als PDF, ein Schreiben zur Stelle und Übung fürs Vorstellungsgespräch. Die ersten Versuche sind gratis." },
    business: { title: "Eigenes Geschäft?", text: "Erstellen Sie eine Geschäftsseite in Sweezy: Kunden sehen Ihre Leistungen, schreiben und buchen. Der Start ist gratis." },
    market: { title: "Hilfe in der Nähe gesucht?", text: "Sweezy hat einen Markt für Dienste, Dinge und Events. Anbietern schreiben Sie direkt in der App." },
    season: { title: "Wohin am Wochenende?", text: "Öffnen Sie in Sweezy die Karte und «Schweiz entdecken»: Ort auswählen, merken und Route starten." },
    plan: { title: "Ihr Plan nach dem Umzug", text: "Sweezy sammelt Schritte, Fristen und Dokumente in einer Liste und erinnert an das Nächste." },
  },
};

const LABELS: Record<Locale, { button: string; note: string; scan: string }> = {
  uk: { button: "Завантажити Sweezy", note: "Для iPhone · завантаження безкоштовне", scan: "Наведіть камеру iPhone" },
  en: { button: "Get Sweezy", note: "For iPhone · free to download", scan: "Point your iPhone camera here" },
  de: { button: "Sweezy laden", note: "Für iPhone · kostenloser Download", scan: "iPhone-Kamera darauf richten" },
};

/** Article topic (lib/editorial) → what the app can do about it. */
const PITCH_BY_TOPIC: Record<string, PitchKey> = {
  status: "letters", insurance: "letters", tax: "letters", banking: "letters",
  work: "work", business: "business", services: "market", season: "season",
};

export function AppCta({ locale, topic, placement, variant = "inline" }: {
  locale: Locale; topic: string; placement: string; variant?: "inline" | "side";
}) {
  const pitch = PITCHES[locale][PITCH_BY_TOPIC[topic] ?? "plan"];
  const label = LABELS[locale];
  return (
    <aside className={`${styles.card} ${styles[variant]} no-print`} aria-label="Sweezy">
      <div className={styles.copy}>
        <p className={styles.title}>{pitch.title}</p>
        <p className={styles.text}>{pitch.text}</p>
      </div>
      {variant === "side" ? (
        <div className={styles.qr}>
          <Image src="/site/app-store-qr.svg" alt="" width={132} height={132} unoptimized />
          <span>{label.scan}</span>
        </div>
      ) : null}
      <div className={styles.action}>
        <a href={appStoreLink(placement)} target="_blank" rel="noreferrer noopener" className={kit.btnLime} data-placement={placement}>
          <AppleLogo size={18} weight="fill" aria-hidden="true" />
          <span>{label.button}</span>
        </a>
        <small>{label.note}</small>
      </div>
    </aside>
  );
}

type Node = { type: string; depth?: number; children?: Node[]; name?: string; attributes?: unknown[] };

/** Puts <AppNote/> before the third H2, so the reader gets two full sections first. Short articles get none. */
export function remarkAppNote() {
  return (tree: Node) => {
    const children = tree.children ?? [];
    const headings = children.flatMap((node, index) => (node.type === "heading" && node.depth === 2 ? [index] : []));
    if (headings.length < 4) return;
    children.splice(headings[2], 0, { type: "mdxJsxFlowElement", name: "AppNote", attributes: [], children: [] });
  };
}
