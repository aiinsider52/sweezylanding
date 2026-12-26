import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "../../../../components/Breadcrumb";
import { JsonLd } from "../../../../components/seo/JsonLd";
import { BASE_URL } from "../../../../../lib/alternates";
import styles from "../../../editorial.module.css";
import { DisplayTitle, kit } from "../../../../components/kit/Kit";
import { RegistrationChecklist } from "./RegistrationChecklist";

const PATH = "/en/guides/zurich/registration";
const URL = `${BASE_URL}${PATH}`;
const UPDATED_AT = "2026-12-26";
const CITY_ARRIVAL_URL = "https://www.stadt-zuerich.ch/zuzug";
const CITY_MOVE_URL = "https://www.stadt-zuerich.ch/umzug";
const CANTON_MIGRATION_URL = "https://www.zh.ch/de/sicherheitsdirektion/migrationsamt.html";
const CANTON_ARRIVAL_URL = "https://www.zh.ch/de/migration-integration/willkommen/english/arriving.html";
const CANTON_CARD_URL = "https://www.zh.ch/de/migration-integration/aufenthalt/biometrische-auslaenderausweise.html";
const SEM_WORK_URL = "https://www.sem.admin.ch/en/working-in-switzerlan";

const faq = [
  {
    q: "How long do I have to register after moving to Zurich?",
    a: "14 days, in the city and in every other municipality of the canton. You can register only once you have actually moved in, and you must do it before you start work.",
  },
  {
    q: "Where do I register when arriving in Zurich from abroad?",
    a: "Book the City of Zurich's arrival-from-abroad appointment. The appointment takes place in person at Personenmeldeamt Zurich South.",
  },
  {
    q: "Can I register a move to Zurich online?",
    a: "If you are moving from another Swiss municipality, check whether your case can use eUmzugCH. Arrivals from abroad must attend in person with an appointment.",
  },
  {
    q: "What if the next appointment is after the 14-day deadline?",
    a: "Book the next available appointment and request a deadline extension through the city's contact form. Keep your booking confirmation; a later appointment does not automatically extend the deadline.",
  },
  {
    q: "Is Personenmeldeamt the same as Migrationsamt Zurich?",
    a: "No. Personenmeldeamt handles city resident registration. The Canton Zurich Migration Office examines applications and issues entry and residence permits.",
  },
  {
    q: "What counts as my domicile address in Zurich?",
    a: "The address in the municipality where you actually live and are registered. If you live in Winterthur or Uster and work in Zurich, your domicile is there and you register there, not in the city of Zurich.",
  },
  {
    q: "Can I change my residence permit appointment?",
    a: "Yes. Move the appointment for your photo and signature online with the token on your confirmation, up to 24 hours before. The earliest new date is seven working days later.",
  },
];

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (params.locale !== "en") return {};
  const title = "Register in Zurich: 14-Day Deadline, Appointment & Documents";
  const description = "Register in Zurich after moving: choose the correct appointment, check the 14-day deadline, prepare documents, and separate city registration from permits.";
  return {
    title,
    description,
    alternates: { canonical: URL },
    openGraph: {
      title,
      description,
      url: URL,
      siteName: "Sweezy",
      type: "article",
      images: [{ url: "/images/canton-zurich.jpg", width: 1200, height: 630, alt: "Zurich city registration guide" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/images/canton-zurich.jpg"] },
  };
}

export default function ZurichRegistrationPage({ params }: { params: { locale: string } }) {
  if (params.locale !== "en") notFound();

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Register in Zurich: Appointment and Documents",
      description: "Official-source guide to resident registration after moving to Zurich.",
      url: URL,
      inLanguage: "en",
      dateModified: UPDATED_AT,
      citation: [CITY_ARRIVAL_URL, CITY_MOVE_URL, CANTON_ARRIVAL_URL, CANTON_CARD_URL, CANTON_MIGRATION_URL, SEM_WORK_URL],
      isPartOf: { "@type": "WebSite", name: "Sweezy", url: BASE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <main lang="en" className={styles.page} data-registration-guide>
      <JsonLd data={schema} />
      <article>
        <Breadcrumb items={[
          { name: "Home", url: "/en" },
          { name: "Guides", url: "/en/guides" },
          { name: "Zurich", url: "/en/guides/zurich" },
          { name: "Registration", url: URL },
        ]} />

        <header className={styles.head} data-photo="true">
          <div className={styles.headCopy}>
            <p className={kit.kicker}>ZURICH / REGISTRATION</p>
            <DisplayTitle as="h1" size="page" className={styles.headTitle} title="Register in Zurich: appointment, deadline and documents" />
            <p className={kit.sub}>Choose the correct city process before booking. Arrival from abroad, arrival from another Swiss municipality and an address change inside Zurich follow different routes.</p>
            <p className={styles.metaChips}><span>Official-source guide · Updated December 26, 2026</span></p>
            <p className={styles.headNote}>
              Narrow guide for city registration. For housing, insurance and permits, use the full <Link href="/en/guides/zurich">moving-to-Zurich guide</Link>.
            </p>
          </div>
          <div className={styles.headPhoto}>
            <Image src="/images/canton-zurich.jpg" alt="Zurich city and lake" fill priority sizes="(max-width: 900px) 100vw, 46vw" />
          </div>
        </header>

        <section className={styles.answer} aria-labelledby="registration-short-answer">
          <div className={styles.answerMain}>
            <p className={kit.kicker}>Short answer</p>
            <h2 id="registration-short-answer">Register within 14 days after your effective move. Arriving from abroad requires an in-person appointment at Personenmeldeamt Zurich South.</h2>
            <dl className={styles.facts}>
              <div><dt>Deadline</dt><dd>Within 14 days</dd></div>
              <div><dt>From abroad</dt><dd>In person, by appointment</dd></div>
              <div><dt>Updated</dt><dd><time dateTime={UPDATED_AT}>December 26, 2026</time></dd></div>
            </dl>
          </div>
          <div className={styles.answerSide}>
            <div>
              <p className={kit.kicker}>Official sources</p>
              <ol className={styles.sourceList}>
                <li><a href={CITY_ARRIVAL_URL} target="_blank" rel="noreferrer noopener">City of Zurich: arrival registration <span aria-hidden>↗</span></a></li>
                <li><a href={CITY_MOVE_URL} target="_blank" rel="noreferrer noopener">City of Zurich: move within city <span aria-hidden>↗</span></a></li>
                <li><a href={CANTON_MIGRATION_URL} target="_blank" rel="noreferrer noopener">Canton Zurich Migration Office <span aria-hidden>↗</span></a></li>
                <li><a href={CANTON_ARRIVAL_URL} target="_blank" rel="noreferrer noopener">Canton Zurich: when you arrive <span aria-hidden>↗</span></a></li>
                <li><a href={CANTON_CARD_URL} target="_blank" rel="noreferrer noopener">Canton Zurich: permit cards and appointments <span aria-hidden>↗</span></a></li>
                <li><a href={SEM_WORK_URL} target="_blank" rel="noreferrer noopener">State Secretariat for Migration: working in Switzerland <span aria-hidden>↗</span></a></li>
              </ol>
            </div>
          </div>
        </section>

        <div className={styles.layout} data-registration-content>
          <nav className={styles.rail} aria-label="On this page">
            <div className={styles.railCard}>
              <div className={styles.railItem}><span className={styles.label}>01</span><strong><a href="#route">Choose route</a></strong></div>
              <div className={styles.railItem}><span className={styles.label}>02</span><strong><a href="#documents">Documents</a></strong></div>
              <div className={styles.railItem}><span className={styles.label}>03</span><strong><a href="#after">After registration</a></strong></div>
              <div className={styles.railItem}><span className={styles.label}>04</span><strong><a href="#offices">City vs canton</a></strong></div>
              <div className={styles.railItem}><span className={styles.label}>05</span><strong><a href="#faq">FAQ</a></strong></div>
            </div>
          </nav>

          <div className={styles.prose}>
            <section id="route" className="scroll-mt-24">
              <h2>Which Zurich registration route applies?</h2>
              <p>Use the route that matches where you moved from. Similar names in the booking system do not mean the procedures are interchangeable.</p>
              <div className={styles.tableWrap}>
                <table className="min-w-[620px]">
                  <thead><tr><th>Situation</th><th>Route</th><th>Important detail</th></tr></thead>
                  <tbody>
                    <tr><td>Arriving from abroad</td><td>Book the arrival-from-abroad appointment</td><td>Attend in person at Zurich South. All family members attend a family registration.</td></tr>
                    <tr><td>Moving from another Swiss municipality</td><td>Check eUmzugCH or book an in-person appointment</td><td>Complete the previous municipality&apos;s departure requirement first.</td></tr>
                    <tr><td>Changing address inside Zurich city</td><td>Report online or book an appointment</td><td>The city&apos;s online address-change form is only for existing Zurich residents.</td></tr>
                    <tr><td>Living elsewhere in Canton Zurich</td><td>Register with your own municipality (Einwohnerkontrolle)</td><td>The 14-day deadline is the same. The municipality gives you its list of documents and fees.</td></tr>
                  </tbody>
                </table>
              </div>
              <p>City registration is due within 14 days. For a new arrival, the city accepts registration only after the effective move-in date.</p>
              <p><strong>No appointment within 14 days?</strong> The city asks you to book the next available appointment and also request a deadline extension through the contact form on its <a href={CITY_ARRIVAL_URL} target="_blank" rel="noreferrer noopener">arrival-registration page</a>. A later booking does not automatically extend the deadline.</p>
            </section>

            <RegistrationChecklist />

            <section id="after" className="scroll-mt-24">
              <h2>After registration: permit card, insurance and tax</h2>
              <p><strong>Residence permit.</strong> If you do not have a permit yet, the canton expects you to apply for it within the same 14 days. EU and EFTA citizens hand in the application at the registration office, which passes it to the Migration Office. Citizens of other countries need an approved work permit before they arrive.</p>
              <p><strong>Appointment for the permit card.</strong> The registration office gives you a date at the Migration Office. EU and EFTA citizens provide a photo and signature; citizens of other countries also give two fingerprints. You can <a href={CANTON_CARD_URL} target="_blank" rel="noreferrer noopener">move the appointment online</a> until 24 hours before.</p>
              <p><strong>Health insurance.</strong> If you had no Swiss policy when you registered, send a copy to the registration office <a href={CANTON_ARRIVAL_URL} target="_blank" rel="noreferrer noopener">within three months</a>.</p>
              <p><strong>Work and tax.</strong> <a href={SEM_WORK_URL} target="_blank" rel="noreferrer noopener">Register before your first working day</a>. Without a C permit, your employer normally deducts tax from your salary; the <Link href="/en/guides/zurich">Zurich guide</Link> explains when you still file a return.</p>
            </section>

            <section id="offices" className="scroll-mt-24">
              <h2>Personenmeldeamt and Migrationsamt do different work</h2>
              <p><strong>Personenmeldeamt Stadt Zurich</strong> handles city resident registration and address changes. <strong>Migrationsamt des Kantons Zurich</strong> examines applications and issues entry and residence permits. Registering the address does not mean every permit step is complete.</p>
              <p>The cantonal Migration Office is at Berninastrasse 45, 8090 Zurich. The counters are open Monday to Friday from 8:00 to 16:30, and the phone line (+41 43 259 88 00) from 8:00 to 11:45 and 13:00 to 16:30. The office is closed from 23 December 2026 to 1 January 2027 and reopens on Monday, 4 January 2027. It has no general email address; use the contact form on its website.</p>
            </section>

            <section id="faq" className="scroll-mt-24">
              <h2>Zurich registration FAQ</h2>
              {faq.map((item) => <div key={item.q}><h3>{item.q}</h3><p>{item.a}</p></div>)}
            </section>

            <section>
              <h2>Continue your move</h2>
              <ul>
                <li><Link href="/en/guides/zurich">Moving to Zurich: housing, insurance and first steps</Link></li>
                <li><Link href="/en/blog/how-to-register-switzerland">How to register in Switzerland</Link></li>
                <li><Link href="/en/blog/swiss-residence-permit-guide">Swiss residence permit guide</Link></li>
                <li><Link href="/en/starter-kit">Your first week in Switzerland: the full starter kit</Link></li>
              </ul>
            </section>
          </div>

          <aside className={`${styles.side} ${styles.sideCard}`}>
            <span className={styles.sideKicker}>NEXT STEP</span>
            <h2>Finish the full Zurich checklist</h2>
            <p>Registration is one step. Keep housing, permit follow-up, insurance and local contacts in one route.</p>
            <Link href="/en/guides/zurich" className={kit.btnLime}>Open Zurich guide →</Link>
          </aside>
        </div>
      </article>
    </main>
  );
}
