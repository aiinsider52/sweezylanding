import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb } from "../../../components/Breadcrumb";
import { JsonLd } from "../../../components/seo/JsonLd";
import { buildLocaleAlternates, BASE_URL } from "../../../../lib/alternates";
import { cantons, getCantonBySlug } from "../../../../data/cantons";
import { RICH_CANTONS, PRIORITY_CANTON_SLUGS, PRIORITY_CANTON_NAMES } from "../../../../data/canton-rich-content";
import { isLocale } from "../../../../lib/blog";
import type { Locale } from "../../../../lib/i18n";
import { appStoreLink } from "../../../../lib/links";
import Link from "next/link";
import { getCantonImage, getCantonImageAlt } from "../../../../lib/editorial";
import styles from "../../editorial.module.css";
import { DisplayTitle, kit } from "../../../components/kit/Kit";
import { SEO_CLUSTERS } from "../../../../data/seo-clusters";
import { travelDestinations } from "../../../../data/travel-destinations";
import { StarterKitBanner } from "../../../components/StarterKitBanner";

/* ─── Generic copy (all 26 cantons, all 3 locales) ─── */
const COPY: Record<
  Locale,
  {
    home: string;
    guides: string;
    title: (name: string) => string;
    description: (name: string, capital: string) => string;
    overview: string;
    registration: string;
    services: string;
    whySweezy: string;
    download: string;
    capital: string;
    population: string;
    languageRegion: string;
    registrationLead: (name: string, capital: string) => string;
    servicesLead: (name: string, capital: string) => string;
    sweezyLead: (name: string) => string;
    overviewLead: (name: string, capital: string, population: string, region: string) => string;
    reg1: string;
    reg2: string;
    reg3: string;
    srv1: string;
    srv2: string;
    srv3: string;
    srv4: string;
    ctaLead: (name: string) => string;
    workflowLead: (name: string) => string;
  }
> = {
  en: {
    home: "Home",
    guides: "Guides",
    title: (name) => `Moving to ${name} — Expat Guide | Sweezy`,
    description: (name, capital) =>
      `Practical expat guide to ${name}: registration steps, permit workflow, local services in ${capital}, and how to settle in with confidence.`,
    overview: "Canton overview",
    registration: "Registration steps after arrival",
    services: "Key services to find early",
    whySweezy: "Why Sweezy helps in this canton",
    download: "Download Sweezy on the App Store",
    capital: "Capital",
    population: "Population",
    languageRegion: "Language region",
    registrationLead: (name, capital) =>
      `${name} has its own cantonal habits, but your move usually starts with local registration in or near ${capital}. After you move in, check the municipality website, book an appointment if required, and prepare your passport, housing proof, employment or residence documents, and any family paperwork.`,
    servicesLead: (name, capital) =>
      `In ${name}, most newcomers should identify a few practical services early: the municipal office, cantonal migration authority where relevant, health insurance comparison workflow, nearby hospitals or clinics, public transport points, and local banking options in ${capital} or your commune.`,
    sweezyLead: (name) =>
      `Sweezy is especially useful in ${name} because it connects relocation guidance with real-life execution. Instead of reading rules in isolation, you can track registration tasks, explore nearby services, and keep permit, insurance, and job-search steps in one workflow.`,
    overviewLead: (name, capital, population, region) =>
      `${name} is one of the 26 Swiss cantons and gives newcomers a mix of local administration, practical infrastructure, and canton-specific rules. With a population of ${population}, a capital in ${capital}, and a ${region.toLowerCase()} context, it is helpful to prepare for both official formalities and daily-life routines before you settle in.`,
    reg1: "Check the local municipality website for deadlines, appointments, and forms.",
    reg2: "Prepare passport, rental contract, permit or work documents, and family records.",
    reg3: "Track health insurance, banking, and permit follow-up right after registration.",
    srv1: "Municipal registration office or residents office",
    srv2: "Relevant cantonal migration or permit authority",
    srv3: "Hospitals, clinics, and insurance-related support services",
    srv4: "Transport hubs, public service counters, and nearby banks",
    ctaLead: (name) =>
      `Use Sweezy to turn Swiss bureaucracy into a clear, step-by-step plan for registration, insurance, service discovery, and job preparation in ${name}.`,
    workflowLead: (name) =>
      `Instead of keeping notes in different apps, use Sweezy to understand the process, save your next step, and find the nearby services you need in ${name}.`,
  },
  uk: {
    home: "Головна",
    guides: "Гіди",
    title: (name) => `Переїзд до ${name} — гід для експатів | Sweezy`,
    description: (name, capital) =>
      `Практичний гід по ${name}: реєстрація після переїзду, документи, ключові сервіси у ${capital} та адаптація у кантоні.`,
    overview: "Огляд кантону",
    registration: "Що зробити після переїзду",
    services: "Ключові сервіси, які варто знайти одразу",
    whySweezy: "Чому Sweezy корисний у цьому кантоні",
    download: "Завантажити Sweezy в App Store",
    capital: "Столиця",
    population: "Населення",
    languageRegion: "Мовний регіон",
    registrationLead: (name, capital) =>
      `У ${name} є свої локальні адміністративні нюанси, але старт після переїзду майже завжди починається з реєстрації у громаді біля ${capital}. Після заселення перевірте сайт вашої Gemeinde або commune, підготуйте паспорт, договір оренди, підставу перебування та документи сім'ї, якщо вони потрібні.`,
    servicesLead: (name, capital) =>
      `У ${name} новоприбулим важливо швидко знайти базові сервіси: муніципальний офіс, міграційний орган кантону, варіанти медичного страхування, лікарні або клініки, транспортну інфраструктуру та банківські сервіси в ${capital} або вашому місті.`,
    sweezyLead: (name) =>
      `Sweezy особливо корисний у ${name}, бо допомагає не губитися між окремими завданнями. У застосунку можна поєднати гайди, чеклісти, карту сервісів і наступні кроки після реєстрації в один зрозумілий план.`,
    overviewLead: (name, capital, population, region) =>
      `${name} — один із 26 кантонів Швейцарії, де поєднуються локальна адміністрація, повсякденна інфраструктура та кантональні правила. Якщо в кантоні проживає близько ${population} людей, столицею є ${capital}, а мовний контекст тут ${region}, то до переїзду варто підготуватися і з бюрократичного, і з практичного боку.`,
    reg1: "Перевірте сайт місцевої громади: строки, запис, форми та перелік документів.",
    reg2: "Підготуйте паспорт, договір оренди, підставу перебування та документи родини.",
    reg3: "Одразу після реєстрації відстежуйте страховку, банк і permit follow-up.",
    srv1: "Муніципальний офіс реєстрації або residents office",
    srv2: "Потрібний кантональний міграційний чи permit орган",
    srv3: "Лікарні, клініки та сервіси, пов'язані зі страховкою",
    srv4: "Транспортні вузли, public service counters і банки поруч",
    ctaLead: (name) =>
      `Використовуйте Sweezy, щоб пройти реєстрацію, страховку, пошук сервісів і старт у ${name} за зрозумілим покроковим планом.`,
    workflowLead: (name) =>
      `Замість нотаток у різних застосунках використовуйте Sweezy, щоб зрозуміти процес, зберегти наступний крок і знайти потрібні сервіси поруч у ${name}.`,
  },
  de: {
    home: "Startseite",
    guides: "Guides",
    title: (name) => `Umzug nach ${name} — Expat Guide | Sweezy`,
    description: (name, capital) =>
      `Praktischer Expat-Guide für ${name}: Anmeldung, Dokumente, wichtige Services in ${capital} und ein strukturierter Start im Kanton.`,
    overview: "Kantonsüberblick",
    registration: "Anmeldung und erste Schritte",
    services: "Wichtige Services am Anfang",
    whySweezy: "Warum Sweezy in diesem Kanton hilft",
    download: "Sweezy im App Store laden",
    capital: "Hauptort",
    population: "Bevölkerung",
    languageRegion: "Sprachregion",
    registrationLead: (name, capital) =>
      `Nach einem Umzug nach ${name} hängt der Anmeldeweg von Ihrer Wohngemeinde, Staatsangehörigkeit und bisherigen Adresse ab. Prüfen Sie die örtlichen Vorgaben, buchen Sie bei Bedarf einen Termin und halten Sie Pass, Wohnnachweis, Arbeitsvertrag oder andere Aufenthaltsunterlagen bereit.`,
    servicesLead: (name, capital) =>
      `In ${name} sollten Expats früh einige Kernstellen kennen: Gemeinde, zuständige Migrationsstelle, Krankenversicherungsoptionen, Spitäler oder Kliniken, Verkehrsanbindung und praktische Bankservices in ${capital} oder Ihrer Wohnregion.`,
    sweezyLead: (name) =>
      `Sweezy ist in ${name} besonders hilfreich, weil die App nicht nur Informationen liefert, sondern den ganzen Ankommensprozess strukturiert. Guides, Checklisten, Services in der Nähe und nächste Schritte bleiben dadurch an einem Ort.`,
    overviewLead: (name, capital, population, region) =>
      `${name} gehört zu den 26 Schweizer Kantonen und verbindet lokale Verwaltung, praktische Infrastruktur und kantonsspezifische Abläufe. Mit rund ${population} Einwohnern und dem Hauptort ${capital} lohnt es sich, den Umzug sowohl organisatorisch als auch alltagstauglich vorzubereiten.`,
    reg1: "Prüfen Sie die Website Ihrer Gemeinde auf Fristen, Termine und Formulare.",
    reg2: "Bereiten Sie Pass, Mietvertrag, Aufenthaltsgrundlage und Familiendokumente vor.",
    reg3: "Behalten Sie danach Krankenversicherung, Bank und Permit-Follow-up im Blick.",
    srv1: "Gemeindeverwaltung oder Einwohneramt",
    srv2: "Zuständige kantonale Migrations- oder Bewilligungsstelle",
    srv3: "Spitäler, Kliniken und versicherungsnahe Services",
    srv4: "Verkehrsknoten, Service-Schalter und Banken in der Nähe",
    ctaLead: (name) =>
      `Nutzen Sie Sweezy, um Anmeldung, Versicherung, Servicesuche und den Start in ${name} als klaren Schritt-für-Schritt-Prozess zu organisieren.`,
    workflowLead: (name) =>
      `Statt Notizen in verschiedenen Apps zu verwalten, nutzen Sie Sweezy, um den Ablauf zu verstehen, den nächsten Schritt zu speichern und wichtige Services in ${name} zu finden.`,
  },
};

type OfficeCopy = {
  heroTitle?: string;
  heroIntro?: string;
  contactFirst?: boolean;
  updatedAt?: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  body: string;
  registrationLead?: string;
  /** Short FAQ answer, so the FAQ does not repeat registrationLead word for word. */
  registrationAnswer?: string;
  registrationSource?: { label: string; url: string };
  faq?: { question: string; answer: string }[];
};

type OfficeSpotlight = {
  name: string;
  regionName: string;
  location: string;
  streetAddress?: string;
  postalCode: string;
  addressLocality: string;
  phone: string;
  email?: string;
  verifiedAt: string;
  website: string;
  hours?: {
    label: Record<Locale, string>;
    spec: { days: string[]; opens: string; closes: string }[];
  };
  /** A locale can be left out where another block on the page already covers the office. */
  copy: Partial<Record<Locale, OfficeCopy>>;
};

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const OFFICE_SPOTLIGHTS: Record<string, OfficeSpotlight> = {
  "appenzell-ausserrhoden": {
    name: "Abteilung Migration Appenzell Ausserrhoden",
    regionName: "Appenzell Ausserrhoden",
    location: "Landsgemeindeplatz 2, 9043 Trogen",
    streetAddress: "Landsgemeindeplatz 2",
    postalCode: "9043",
    addressLocality: "Trogen",
    phone: "+41 71 343 63 33",
    email: "migration@ar.ch",
    verifiedAt: "2026-12-26",
    website: "https://ar.ch/verwaltung/departement-inneres-und-sicherheit/amt-fuer-inneres/abteilung-migration/",
    hours: {
      label: {
        en: "Monday to Friday, 08:00–11:30 and 14:00–17:00",
        uk: "понеділок – п’ятниця, 08:00–11:30 і 14:00–17:00",
        de: "Montag bis Freitag, 8.00–11.30 und 14.00–17.00 Uhr",
      },
      spec: [
        { days: WEEKDAYS, opens: "08:00", closes: "11:30" },
        { days: WEEKDAYS, opens: "14:00", closes: "17:00" },
      ],
    },
    copy: {
      en: {
        metaTitle: "Herisau Migration Office (Appenzell AR): It Is in Trogen",
        heroTitle: "Appenzell Ausserrhoden Migration Office: in Trogen, not Herisau",
        heroIntro: "The migration office for Appenzell Ausserrhoden is in Trogen, not in Herisau. The address is Landsgemeindeplatz 2, 9043 Trogen. Check first whether you need to go there: many applications are handed in at your commune’s residents’ office. Sweezy is an independent guide.",
        contactFirst: true,
        updatedAt: "2026-12-26",
        metaDescription: "The migration office people look for in Herisau is at Landsgemeindeplatz 2, 9043 Trogen. Phone, email, opening hours and what your commune handles.",
        heading: "Address, phone and opening hours",
        body: "The office is called Abteilung Migration and sits at Landsgemeindeplatz 2 in Trogen, not in Herisau. It grants and renews residence permits; many application files go in through your commune.",
        registrationLead: "Start at the residents’ office (Einwohnerkontrolle) of the commune you live in. EU/EFTA citizens who move here to work as employees hand in their permit file there when they register and before the job starts. If you move in from another canton, the file also goes to the residents’ office of your new commune. With an EU/EFTA permit you report the move within 14 days; other foreign nationals have to apply for the change of canton. When an employer hires someone from outside the EU/EFTA who still lives abroad, the employer files the application with the migration authority, and the person may enter only once the permit is granted.",
        registrationAnswer: "At the residents’ office (Einwohnerkontrolle) of your commune, not at the migration office in Trogen.",
        registrationSource: { label: "Canton AR: entry and residence, forms and leaflets (German)", url: "https://ar.ch/verwaltung/departement-inneres-und-sicherheit/amt-fuer-inneres/abteilung-migration/einreise-und-aufenthalt/" },
        faq: [
          { question: "Is the migration office in Herisau or in Trogen?", answer: "In Trogen, at Landsgemeindeplatz 2. It is part of the Amt für Inneres, which has the same address, and it serves the whole canton, Herisau included." },
          { question: "Who issues and renews permits N, F and S?", answer: "The Abteilung Migration in Trogen. The cantonal form for this is Formular 5. It has a section for the residents’ office to complete, so ask your commune before you send it." },
        ],
      },
      uk: {
        metaTitle: "Міграційний офіс Герізау (Appenzell AR): адреса в Трогені",
        heroTitle: "Міграційний офіс Appenzell Ausserrhoden: у Трогені, не в Герізау",
        heroIntro: "Міграційний офіс кантону Appenzell Ausserrhoden розташований у Трогені (Trogen), а не в Герізау (Herisau). Адреса: Landsgemeindeplatz 2, 9043 Trogen. Спершу перевірте, чи треба туди їхати: багато заяв подають у своїй громаді. Sweezy — незалежний гід.",
        contactFirst: true,
        updatedAt: "2026-12-26",
        metaDescription: "Міграційний офіс, який шукають у Герізау, працює в Трогені: Landsgemeindeplatz 2, 9043 Trogen. Телефон, email, години роботи та що вирішує громада.",
        heading: "Адреса, телефон і години роботи",
        body: "Офіс називається Abteilung Migration і розташований на Landsgemeindeplatz 2 у Трогені, а не в Герізау. Він видає та продовжує дозволи на проживання, але багато документів подають через громаду.",
        registrationLead: "Почніть з Einwohnerkontrolle громади, у якій живете. Громадяни ЄС/ЄАВТ, які переїжджають на роботу за наймом, подають там документи на дозвіл під час реєстрації та до початку роботи. Якщо ви переїжджаєте з іншого кантону, документи теж подають в Einwohnerkontrolle нової громади. З дозволом EU/EFTA про переїзд повідомляють протягом 14 днів; іншим іноземцям потрібно подати заяву на зміну кантону. Якщо роботодавець наймає людину з третьої країни, яка ще живе за кордоном, заяву до міграційного органу подає він, а в’їжджати можна лише після отримання дозволу.",
        registrationAnswer: "В Einwohnerkontrolle вашої громади, а не в міграційному офісі в Трогені.",
        registrationSource: { label: "Кантон AR: в’їзд і проживання, бланки та пам’ятки (німецькою)", url: "https://ar.ch/verwaltung/departement-inneres-und-sicherheit/amt-fuer-inneres/abteilung-migration/einreise-und-aufenthalt/" },
        faq: [
          { question: "Міграційний офіс у Герізау чи в Трогені?", answer: "У Трогені, Landsgemeindeplatz 2. Він належить до Amt für Inneres за тією самою адресою та обслуговує весь кантон, зокрема й Герізау." },
          { question: "Хто видає та продовжує посвідчення S?", answer: "Посвідчення N, F і S видає та продовжує Abteilung Migration у Трогені. Для цього є кантональний бланк Formular 5. У ньому є частина, яку заповнює Einwohnerkontrolle, тому перед відправленням запитайте у своїй громаді." },
        ],
      },
      de: {
        metaTitle: "Migrationsamt Herisau, Appenzell Ausserrhoden: in Trogen",
        heroTitle: "Migrationsamt Herisau (Appenzell Ausserrhoden): Adresse in Trogen",
        heroIntro: "Das Migrationsamt von Appenzell Ausserrhoden ist in Trogen, nicht in Herisau. Die Adresse lautet Landsgemeindeplatz 2, 9043 Trogen. Prüfen Sie zuerst, ob Sie überhaupt hinfahren müssen: Viele Gesuche geben Sie bei der Einwohnerkontrolle Ihrer Gemeinde ab. Sweezy ist ein unabhängiger Ratgeber.",
        contactFirst: true,
        updatedAt: "2026-12-26",
        metaDescription: "Das Migrationsamt für Herisau und ganz Appenzell Ausserrhoden ist in Trogen: Landsgemeindeplatz 2. Telefon, E-Mail, Öffnungszeiten und was die Gemeinde macht.",
        heading: "Migrationsamt Herisau und Appenzell Ausserrhoden: Adresse, Telefon, Öffnungszeiten",
        body: "Die Stelle heisst Abteilung Migration und befindet sich am Landsgemeindeplatz 2 in Trogen, nicht in Herisau. Sie erteilt und verlängert Bewilligungen; viele Gesuche laufen aber über die Einwohnerkontrolle Ihrer Gemeinde.",
        registrationLead: "Gehen Sie zuerst zur Einwohnerkontrolle Ihrer Wohngemeinde. Wer als EU/EFTA-Bürgerin oder EU/EFTA-Bürger für eine Anstellung zuzieht, gibt die Gesuchsunterlagen dort bei der Anmeldung und vor dem Stellenantritt ab. Auch beim Zuzug aus einem anderen Kanton gehören die Unterlagen zur Einwohnerkontrolle des neuen Wohnortes. Mit einer EU/EFTA-Bewilligung melden Sie den Wechsel innert 14 Tagen; andere ausländische Personen brauchen ein Gesuch um Kantonswechsel. Stellt ein Betrieb jemanden aus einem Drittstaat an, reicht der Arbeitgeber das Gesuch bei der Migrationsbehörde ein. Einreisen darf die Person erst, wenn die Bewilligung vorliegt.",
        registrationAnswer: "Bei der Einwohnerkontrolle Ihrer Wohngemeinde, nicht beim Migrationsamt in Trogen.",
        registrationSource: { label: "Kanton AR: Einreise und Aufenthalt, Formulare und Merkblätter", url: "https://ar.ch/verwaltung/departement-inneres-und-sicherheit/amt-fuer-inneres/abteilung-migration/einreise-und-aufenthalt/" },
        faq: [
          { question: "Ist das Migrationsamt in Herisau oder in Trogen?", answer: "In Trogen, am Landsgemeindeplatz 2. Die Abteilung gehört zum Amt für Inneres an derselben Adresse und ist für den ganzen Kanton zuständig, auch für Herisau." },
          { question: "Wer verlängert die Ausweise N, F und S?", answer: "Die Abteilung Migration in Trogen stellt sie aus und verlängert sie. Das kantonale Gesuch ist das Formular 5. Es enthält einen Teil, den die Einwohnerkontrolle ausfüllt; fragen Sie deshalb vor dem Einsenden bei Ihrer Gemeinde nach." },
        ],
      },
    },
  },
  "appenzell-innerrhoden": {
    name: "Bevölkerungsdienste Appenzell Innerrhoden",
    regionName: "Appenzell Innerrhoden",
    location: "Marktgasse 2, 9050 Appenzell",
    streetAddress: "Marktgasse 2",
    postalCode: "9050",
    addressLocality: "Appenzell",
    phone: "+41 71 788 95 21",
    email: "bevoelkerungsdienste@ai.ch",
    verifiedAt: "2026-12-26",
    website: "https://www.ai.ch/themen/auslaender/migration",
    hours: {
      label: {
        en: "Monday to Friday 08:00–11:30; Tuesday, Wednesday and Friday also 14:00–17:00",
        uk: "понеділок – п’ятниця 08:00–11:30; у вівторок, середу та п’ятницю також 14:00–17:00",
        de: "Montag bis Freitag 8.00–11.30 Uhr; Dienstag, Mittwoch und Freitag auch 14.00–17.00 Uhr",
      },
      spec: [
        { days: WEEKDAYS, opens: "08:00", closes: "11:30" },
        { days: ["Tuesday", "Wednesday", "Friday"], opens: "14:00", closes: "17:00" },
      ],
    },
    copy: {
      en: {
        metaTitle: "Appenzell Innerrhoden Migration Office: Address & Hours",
        heroTitle: "Appenzell Innerrhoden Migration Office: address and registration",
        heroIntro: "The migration authority of Appenzell Innerrhoden is the Bevölkerungsdienste at Marktgasse 2 in Appenzell. It decides on entry, residence and work for foreign nationals in the canton. Sweezy is an independent guide.",
        contactFirst: true,
        updatedAt: "2026-12-26",
        metaDescription: "The migration authority of Appenzell Innerrhoden is the Bevölkerungsdienste, Marktgasse 2, 9050 Appenzell. Phone, opening hours and where to apply.",
        heading: "Address, phone and opening hours",
        body: "Appenzell Innerrhoden’s migration office is called Bevölkerungsdienste and is at Marktgasse 2, 9050 Appenzell. Apply there directly if you are still abroad; if you already live in Switzerland, apply through the residents’ office.",
        registrationLead: "Register within 14 days of moving in, either in person at the residents’ office (Einwohnerkontrolle) or online through eUmzug. Foreign nationals bring the canton’s application form, a valid passport, their foreign national’s permit, AHV card and lease, plus the current health insurance policy if they come from another canton. The office in Appenzell shares its address with the Bevölkerungsdienste; Oberegg has its own residents’ office.",
        registrationAnswer: "At the residents’ office (Einwohnerkontrolle) within 14 days, in person or online through eUmzug.",
        registrationSource: { label: "Canton AI: registering, deregistering and moving (German)", url: "https://www.ai.ch/themen/persoenliches/wohnen-und-umziehen/an-und-abmelden" },
      },
      uk: {
        metaTitle: "Міграційний офіс Appenzell Innerrhoden: адреса, години",
        heroTitle: "Міграційний офіс Appenzell Innerrhoden: адреса та реєстрація",
        heroIntro: "Міграційний орган кантону Appenzell Innerrhoden — це Bevölkerungsdienste за адресою Marktgasse 2 в Аппенцеллі. Він відповідає за в’їзд, проживання та роботу іноземців у кантоні. Sweezy — незалежний гід.",
        contactFirst: true,
        updatedAt: "2026-12-26",
        metaDescription: "Міграційний орган Appenzell Innerrhoden: Bevölkerungsdienste, Marktgasse 2, 9050 Appenzell. Телефон, години роботи та куди подавати заяву.",
        heading: "Адреса, телефон і години роботи",
        body: "Міграційний офіс Appenzell Innerrhoden називається Bevölkerungsdienste, адреса: Marktgasse 2, 9050 Appenzell. Якщо ви ще за кордоном, подавайте заяву прямо туди; якщо вже живете у Швейцарії — через Einwohnerkontrolle.",
        registrationLead: "Зареєструйтеся протягом 14 днів після переїзду: особисто в Einwohnerkontrolle або онлайн через eUmzug. Іноземці приносять кантональний бланк заяви, чинний паспорт, посвідчення іноземця, картку AHV і договір оренди, а при переїзді з іншого кантону ще й чинний поліс медичного страхування. Einwohnerkontrolle в Аппенцеллі має ту саму адресу, що й Bevölkerungsdienste; у громаді Oberegg є власна.",
        registrationAnswer: "В Einwohnerkontrolle протягом 14 днів, особисто або онлайн через eUmzug.",
        registrationSource: { label: "Кантон AI: реєстрація, зняття з реєстрації та переїзд (німецькою)", url: "https://www.ai.ch/themen/persoenliches/wohnen-und-umziehen/an-und-abmelden" },
      },
      de: {
        metaTitle: "Migrationsamt Appenzell Innerrhoden: Adresse & Zeiten",
        heroTitle: "Migrationsamt Appenzell Innerrhoden: Adresse und Anmeldung",
        heroIntro: "Das Migrationsamt von Appenzell Innerrhoden heisst Bevölkerungsdienste und ist an der Marktgasse 2 in Appenzell. Es regelt Einreise, Aufenthalt und Erwerbstätigkeit ausländischer Personen im Kanton. Sweezy ist ein unabhängiger Ratgeber.",
        contactFirst: true,
        updatedAt: "2026-12-26",
        metaDescription: "Das Migrationsamt Appenzell Innerrhoden sind die Bevölkerungsdienste, Marktgasse 2, 9050 Appenzell. Telefon, Öffnungszeiten und wo Sie Gesuche einreichen.",
        heading: "Adresse, Telefon und Öffnungszeiten",
        body: "Zuständig sind die Bevölkerungsdienste an der Marktgasse 2, 9050 Appenzell. Wer noch im Ausland ist, reicht das Gesuch direkt dort ein; wer schon in der Schweiz lebt, bei der zuständigen Einwohnerkontrolle.",
        registrationLead: "Melden Sie sich innert 14 Tagen nach dem Zuzug an, persönlich bei der Einwohnerkontrolle oder online über eUmzug. Ausländische Personen brauchen das kantonale Gesuchsformular, einen gültigen Reisepass, den Ausländerausweis, den AHV-Ausweis und den Mietvertrag, beim Zuzug aus einem anderen Kanton auch die aktuelle Krankenkassenpolice. Die Einwohnerkontrolle Appenzell hat dieselbe Adresse wie die Bevölkerungsdienste; Oberegg führt eine eigene.",
        registrationAnswer: "Bei der Einwohnerkontrolle, innert 14 Tagen, persönlich oder online über eUmzug.",
        registrationSource: { label: "Kanton AI: An-, Ab- und Ummelden", url: "https://www.ai.ch/themen/persoenliches/wohnen-und-umziehen/an-und-abmelden" },
      },
    },
  },
  "basel-stadt": {
    name: "Migrationsamt Basel-Stadt",
    regionName: "Basel-Stadt",
    location: "Schwarzwaldallee (Provisorium, Gebäude 1008), 4058 Basel",
    streetAddress: "Schwarzwaldallee, Provisorium Gebäude 1008",
    postalCode: "4058",
    addressLocality: "Basel",
    phone: "+41 61 267 70 70",
    verifiedAt: "2026-12-26",
    website: "https://www.bs.ch/jsd/bdm/migrationsamt",
    hours: {
      label: {
        en: "Monday, Tuesday, Wednesday and Friday 09:00–16:00; Thursday 13:00–16:00. Phone: Monday to Friday 09:00–12:00",
        uk: "понеділок, вівторок, середа та п’ятниця 09:00–16:00; четвер 13:00–16:00. Телефон: понеділок – п’ятниця 09:00–12:00",
        de: "Montag, Dienstag, Mittwoch und Freitag 9.00–16.00 Uhr; Donnerstag 13.00–16.00 Uhr. Telefon: Montag bis Freitag 9.00–12.00 Uhr",
      },
      spec: [
        { days: ["Monday", "Tuesday", "Wednesday", "Friday"], opens: "09:00", closes: "16:00" },
        { days: ["Thursday"], opens: "13:00", closes: "16:00" },
      ],
    },
    copy: {
      en: {
        metaTitle: "Basel-Stadt Migration Office: Temporary Address & Hours",
        metaDescription: "The Basel-Stadt migration office counters have moved to Schwarzwaldallee, opposite Badischer Bahnhof. Opening hours and phone.",
        heading: "Address, phone and opening hours",
        body: "The counters of the Basel-Stadt migration office and residents’ office are no longer at Spiegelgasse. Since 2 November 2026 they have been in a temporary building on Schwarzwaldallee, opposite the main entrance of Badischer Bahnhof. The canton plans to move back in 2028.",
        registrationSource: { label: "Canton Basel-Stadt: temporary counters (German)", url: "https://www.bs.ch/jsd/bdm/provisorische-schalter-bevoelkerungsamt-und-migrationsamt" },
      },
      uk: {
        metaTitle: "Міграційний офіс Базеля: тимчасова адреса та години",
        metaDescription: "Міграційний офіс Basel-Stadt тимчасово працює на Schwarzwaldallee, навпроти Badischer Bahnhof. Години роботи й телефон.",
        heading: "Адреса, телефон і години роботи",
        body: "Міграційний офіс і Einwohneramt кантону Basel-Stadt більше не приймають на Spiegelgasse. З 2 листопада 2026 року вони працюють у тимчасовій будівлі на Schwarzwaldallee, навпроти головного входу Badischer Bahnhof. Повернення кантон планує на 2028 рік.",
        registrationSource: { label: "Кантон Basel-Stadt: тимчасове приміщення (німецькою)", url: "https://www.bs.ch/jsd/bdm/provisorische-schalter-bevoelkerungsamt-und-migrationsamt" },
      },
      de: {
        metaTitle: "Umzug nach Basel-Stadt: Migrationsamt & Anmeldung",
        heroTitle: "Umzug nach Basel-Stadt: Migrationsamt und Anmeldung",
        heroIntro: "Das Migrationsamt und das Einwohneramt Basel-Stadt sind umgezogen. Seit dem 2. November 2026 finden Sie die Schalter in einem Provisorium an der Schwarzwaldallee, gegenüber dem Badischen Bahnhof. Sweezy ist ein unabhängiger Ratgeber.",
        contactFirst: true,
        updatedAt: "2026-12-26",
        metaDescription: "Migrationsamt und Einwohneramt Basel-Stadt sind im Provisorium an der Schwarzwaldallee, gegenüber dem Badischen Bahnhof. Öffnungszeiten, Telefon und Anmeldung innert 14 Tagen.",
        heading: "Migrationsamt Basel-Stadt: Adresse, Telefon, Öffnungszeiten",
        body: "Die Schalter sind nicht mehr an der Spiegelgasse, sondern im Provisorium an der Schwarzwaldallee, gegenüber dem Haupteingang des Badischen Bahnhofs. Die Rückkehr in den Spiegelhof ist für 2028 vorgesehen.",
        registrationLead: "Melden Sie sich innert 14 Tagen beim Einwohneramt an, wenn Sie nach Basel ziehen. Beginnen Sie mit dem Online-Formular des Kantons: Es zeigt, welche Unterlagen Sie brauchen und ob Sie persönlich erscheinen müssen. Vor Ort geht die Anmeldung nur mit Termin, und den buchen Sie im selben Formular. Sie kostet 25 Franken pro Person; den Ausländerausweis stellt das Migrationsamt separat in Rechnung. Wer nach Riehen oder Bettingen zieht, kann sich auch bei der dortigen Gemeindeverwaltung anmelden.",
        registrationAnswer: "Beim Einwohneramt Basel-Stadt, innert 14 Tagen, am besten über das Online-Formular des Kantons. In Riehen und Bettingen geht es auch bei der Gemeindeverwaltung.",
        registrationSource: { label: "Kanton Basel-Stadt: Zuzug in den Kanton", url: "https://www.bs.ch/themen/persoenliches-und-wohnen/zuzug-und-aufenthalt/zuzug-den-kanton-basel-stadt" },
        faq: [
          { question: "Wie komme ich zum Provisorium?", answer: "Mit Tram 1, 2, 6 oder 21 oder mit dem Bus bis Badischer Bahnhof. Der ausgeschilderte Weg führt links der Sekundarschule Rosental durch den Park zum Gebäude 1008. Die Schalterhalle ist barrierefrei zugänglich." },
        ],
      },
    },
  },
  zurich: {
    name: "Migrationsamt des Kantons Zürich",
    regionName: "Zürich",
    location: "Berninastrasse 45, 8090 Zürich",
    streetAddress: "Berninastrasse 45",
    postalCode: "8090",
    addressLocality: "Zürich",
    phone: "+41 43 259 88 00",
    verifiedAt: "2026-12-26",
    website: "https://www.zh.ch/de/sicherheitsdirektion/migrationsamt.html",
    hours: {
      label: {
        en: "Monday to Friday 08:00–16:30",
        uk: "понеділок – п’ятниця 08:00–16:30",
        de: "Montag bis Freitag 8.00–16.30 Uhr. Telefon: Montag bis Freitag 8.00–11.45 und 13.00–16.30 Uhr",
      },
      spec: [{ days: WEEKDAYS, opens: "08:00", closes: "16:30" }],
    },
    // English and Ukrainian already have the full Zurich guide with this contact.
    copy: {
      de: {
        metaTitle: "Umzug nach Zürich: Migrationsamt, Adresse & Anmeldung",
        heroTitle: "Umzug nach Zürich: Migrationsamt und Anmeldung",
        heroIntro: "Nach dem Umzug in den Kanton Zürich gehen Sie zuerst zur Einwohnerkontrolle Ihrer Gemeinde, nicht zum Migrationsamt. Dort melden Sie sich innert 14 Tagen an und beantragen auch die Aufenthaltsbewilligung. Sweezy ist ein unabhängiger Ratgeber.",
        contactFirst: true,
        updatedAt: "2026-12-26",
        metaDescription: "Migrationsamt Zürich: Berninastrasse 45, Öffnungszeiten, Telefon. Das Gesuch für die Aufenthaltsbewilligung geben Sie bei Ihrer Gemeinde ab.",
        heading: "Migrationsamt Zürich: Adresse, Telefon, Öffnungszeiten",
        body: "Das Migrationsamt des Kantons Zürich ist an der Berninastrasse 45. Gesuche um eine Aufenthaltsbewilligung oder deren Verlängerung geben Sie persönlich bei der Einwohnerkontrolle Ihrer Gemeinde ab.",
        registrationLead: "Sie haben 14 Tage Zeit, um sich bei Ihrer neuen Wohngemeinde anzumelden. In dieser Frist beantragen Sie dort auch die Aufenthaltsbewilligung, falls Sie noch keine haben. Welche Unterlagen nötig sind und was die Anmeldung kostet, sagt Ihnen die Gemeinde. Den Nachweis der Krankenversicherung können Sie innerhalb von drei Monaten nachreichen.",
        registrationAnswer: "Bei der Einwohnerkontrolle Ihrer Wohngemeinde, innert 14 Tagen.",
        registrationSource: { label: "Kanton Zürich: Ankommen", url: "https://www.zh.ch/de/migration-integration/willkommen/deutsch/ankommen.html" },
        faq: [
          { question: "Wann muss ich selbst zum Migrationsamt?", answer: "Für die Foto-, Unterschrift- und, bei Drittstaatsangehörigen, Fingerabdruckerfassung für den Ausländerausweis. Den Termin erhalten Sie, nachdem Sie das Gesuch bei der Einwohnerkontrolle abgegeben haben." },
          { question: "Kann ich dem Migrationsamt Zürich eine E-Mail schreiben?", answer: "Nein, das Amt hat keine allgemeine E-Mail-Adresse. Verwenden Sie das Online-Kontaktformular auf zh.ch oder rufen Sie an." },
        ],
      },
    },
  },
  zug: {
    name: "Amt für Migration Kanton Zug",
    regionName: "Zug",
    location: "Aabachstrasse 1, 6301 Zug",
    streetAddress: "Aabachstrasse 1",
    postalCode: "6301",
    addressLocality: "Zug",
    phone: "+41 41 594 40 00",
    email: "info.afm@zg.ch",
    verifiedAt: "2026-12-26",
    website: "https://zg.ch/de/sicherheitsdirektion/amt-fuer-migration",
    hours: {
      label: {
        en: "Monday 08:00–11:45 and 14:00–18:00; Tuesday to Thursday 08:00–11:45 and 14:00–17:00; Friday 08:00–16:00. Phone: Monday to Friday 08:00–11:00 and 14:00–16:00",
        uk: "понеділок 08:00–11:45 і 14:00–18:00; вівторок – четвер 08:00–11:45 і 14:00–17:00; п’ятниця 08:00–16:00. Телефон: понеділок – п’ятниця 08:00–11:00 і 14:00–16:00",
        de: "Montag 8.00–11.45 und 14.00–18.00 Uhr; Dienstag bis Donnerstag 8.00–11.45 und 14.00–17.00 Uhr; Freitag 8.00–16.00 Uhr. Telefon: Montag bis Freitag 8.00–11.00 und 14.00–16.00 Uhr",
      },
      spec: [
        { days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:00", closes: "11:45" },
        { days: ["Monday"], opens: "14:00", closes: "18:00" },
        { days: ["Tuesday", "Wednesday", "Thursday"], opens: "14:00", closes: "17:00" },
        { days: ["Friday"], opens: "08:00", closes: "16:00" },
      ],
    },
    copy: {
      en: {
        metaTitle: "Zug Migration Office & Moving Guide | Sweezy",
        metaDescription: "Official Zug Migration Office contact details plus residence, work-permit and local registration guidance for newcomers moving to Canton Zug.",
        heading: "Zug Migration Office: official contact",
        body: "The Canton Zug Migration Office is at Aabachstrasse 1, 6301 Zug. It handles entry, residence and work for foreign nationals in the whole canton.",
        faq: [
          { question: "How do I renew a B or C permit in Zug?", answer: "You receive an expiry notice by post about two months before the date. Fill it in, sign it and return it to the Migration Office at least 14 days before the permit or control period ends." },
        ],
        registrationLead: "Check both your nationality and where you are moving from. Foreign nationals arriving in the City of Zug from abroad or another canton register through the Canton Zug Migration Office. For a move within the canton, the city says to deregister with the previous municipality; it receives registration from the Migration Office. Swiss citizens follow the separate city registration procedure. For another Zug municipality, check its own arrival instructions.",
        updatedAt: "2026-12-26",
        registrationSource: { label: "City of Zug: arrival routes by nationality and previous residence", url: "https://stadtzug.ch/de/leben/wohnen-umziehen/umziehen/zuzug" },
      },
      uk: {
        metaTitle: "Міграційний офіс Zug: контакти та гід | Sweezy",
        metaDescription: "Офіційні контакти міграційного офісу кантону Zug та пояснення щодо реєстрації адреси, проживання й дозволу на роботу.",
        heading: "Міграційний офіс Zug: офіційні контакти",
        body: "Міграційний офіс кантону Zug розташований за адресою Aabachstrasse 1, 6301 Zug. Він відповідає за в’їзд, проживання та роботу іноземців у всьому кантоні.",
        faq: [
          { question: "Як продовжити дозвіл B або C у Цузі?", answer: "Приблизно за два місяці до закінчення строку поштою надходить повідомлення (Verfallsanzeige). Заповніть його, підпишіть і поверніть до Amt für Migration щонайменше за 14 днів до кінця строку дії дозволу або контрольного строку." },
        ],
        registrationLead: "Для іноземців після переїзду до міста Zug з-за кордону чи іншого кантону реєстрація починається в Amt für Migration кантону. При переїзді в межах кантону місто вказує знятися з реєстрації у попередній громаді; дані нової реєстрації воно отримує від міграційного офісу. Для громадян Швейцарії є окрема міська процедура. Якщо живете в іншій громаді кантону, перевірте її власні інструкції.",
        updatedAt: "2026-12-26",
        registrationSource: { label: "Місто Zug: порядок реєстрації за громадянством і попередньою адресою", url: "https://stadtzug.ch/de/leben/wohnen-umziehen/umziehen/zuzug" },
      },
      de: {
        metaTitle: "Migrationsamt Zug: Kontakt & Umzugsratgeber | Sweezy",
        metaDescription: "Offizielle Kontaktdaten des Amts für Migration Zug sowie Hinweise zu Wohnsitzanmeldung, Aufenthalt und Arbeitsbewilligung.",
        heading: "Migrationsamt Zug: offizieller Kontakt",
        body: "Das Amt für Migration des Kantons Zug ist an der Aabachstrasse 1, 6301 Zug. Es regelt Einreise, Aufenthalt und Erwerbstätigkeit ausländischer Personen im ganzen Kanton.",
        faq: [
          { question: "Wie verlängere ich einen Ausweis B oder C in Zug?", answer: "Rund zwei Monate vor Ablauf erhalten Sie per Post eine Verfallsanzeige. Senden Sie diese ausgefüllt und unterschrieben spätestens 14 Tage vor Ablauf der Bewilligung oder der Kontrollfrist an das Amt für Migration." },
        ],
        registrationLead: "Ausländische Personen melden einen Zuzug aus dem Ausland oder einem anderen Kanton in die Stadt Zug beim kantonalen Amt für Migration an. Bei einem Umzug innerhalb des Kantons verlangt die Stadt die Abmeldung bei der bisherigen Gemeinde und erhält die Anmeldung vom Migrationsamt. Schweizer Staatsangehörige nutzen das separate städtische Verfahren. Für andere Zuger Gemeinden die jeweiligen Zuzugsinformationen prüfen.",
        updatedAt: "2026-12-26",
        registrationSource: { label: "Stadt Zug: Zuzug nach Staatsangehörigkeit und bisherigem Wohnort", url: "https://stadtzug.ch/de/leben/wohnen-umziehen/umziehen/zuzug" },
      },
    },
  },
  "st-gallen": {
    name: "Migrationsamt Kanton St.Gallen — Ausländerabteilung",
    regionName: "St. Gallen",
    location: "Oberer Graben 38, 9001 St.Gallen",
    streetAddress: "Oberer Graben 38",
    postalCode: "9001",
    addressLocality: "St.Gallen",
    phone: "+41 58 229 36 90",
    verifiedAt: "2026-09-02",
    website: "https://www.sg.ch/politik-verwaltung/departemente-und-staatskanzlei/sicherheits--und-justizdepartement/migrationsamt.html",
    copy: {
      en: {
        metaTitle: "St. Gallen Migration Office & Moving Guide | Sweezy",
        metaDescription: "Official St. Gallen Migration Office contact plus residence-permit and local registration guidance for newcomers moving to the canton.",
        heading: "St. Gallen Migration Office: official contact",
        body: "The Canton St. Gallen Migration Office implements federal migration and identity-document rules. Use your municipality for local arrival registration and the cantonal Foreign Nationals Division for residence-permit matters.",
        registrationLead: "First check whether your new address is in the City of St. Gallen or another municipality in the canton. The city's Population Services (Bevölkerungsdienste) handle local arrival registration; foreign residents must register within 14 days and before starting work. Confirm the route for your nationality and previous residence, rather than assuming an online address change covers a first arrival from abroad. If you live elsewhere in the canton, use that municipality's instructions.",
        updatedAt: "2026-10-22",
        registrationSource: { label: "City of St. Gallen: arrival and residence registration", url: "https://www.stadt.sg.ch/home/gesellschaft-sicherheit/leben-schweiz/aufenthalt-niederlassung-bewilligung.html" },
      },
      uk: {
        metaTitle: "Міграційний офіс St. Gallen: контакти та гід | Sweezy",
        metaDescription: "Офіційні контакти міграційного офісу St. Gallen та пояснення щодо реєстрації й дозволу на проживання у кантоні.",
        heading: "Міграційний офіс St. Gallen: офіційні контакти",
        body: "Міграційний офіс кантону St. Gallen виконує федеральні правила у сфері міграції та документів. Прибуття реєструйте у своїй громаді, а питання дозволу на проживання спрямовуйте до кантонального відділу у справах іноземців.",
      },
      de: {
        metaTitle: "Migrationsamt St. Gallen: Kontakt & Umzug | Sweezy",
        metaDescription: "Offizieller Kontakt des Migrationsamts St. Gallen plus Hinweise zu Anmeldung und Aufenthaltsbewilligung im Kanton.",
        heading: "Migrationsamt St. Gallen: offizieller Kontakt",
        body: "Das Migrationsamt des Kantons St. Gallen setzt die bundesrechtlichen Vorgaben zu Migration und Ausweisen um. Die Ankunft melden Sie bei Ihrer Gemeinde; die Ausländerabteilung bearbeitet Aufenthalts- und Bewilligungsfragen.",
      },
    },
  },
  fribourg: {
    name: "Service de la population et des migrants (SPoMi) / Amt für Bevölkerung und Migration (BMA)",
    regionName: "Fribourg / Freiburg",
    location: "Route d’Englisberg 11, 1763 Granges-Paccot",
    streetAddress: "Route d’Englisberg 11",
    postalCode: "1763",
    addressLocality: "Granges-Paccot",
    phone: "+41 26 305 14 92",
    email: "spomi@fr.ch",
    verifiedAt: "2026-12-26",
    website: "https://www.fr.ch/de/sjsd/bma",
    hours: {
      label: {
        en: "Monday to Friday 08:00–11:30 (general counters)",
        uk: "понеділок – п’ятниця 08:00–11:30 (загальний прийом)",
        de: "Montag bis Freitag 8.00–11.30 Uhr (allgemeine Schalter)",
      },
      spec: [{ days: WEEKDAYS, opens: "08:00", closes: "11:30" }],
    },
    copy: {
      en: {
        metaTitle: "SPoMi Fribourg (BMA): Address, Opening Hours, Contact",
        heroTitle: "SPoMi Fribourg (BMA): address, hours and permits by post",
        heroIntro: "SPoMi is the migration office of the canton of Fribourg: Service de la population et des migrants in French, Amt für Bevölkerung und Migration (BMA) in German. You will find it at Route d’Englisberg 11 in Granges-Paccot, but most permit matters can be done by post or email. Sweezy is an independent guide.",
        contactFirst: true,
        updatedAt: "2026-12-26",
        metaDescription: "SPoMi/BMA, Fribourg’s migration office: Route d’Englisberg 11, Granges-Paccot, open weekday mornings 08:00–11:30. Phone numbers and what to send by post.",
        heading: "SPoMi Fribourg: address, phone and opening hours",
        body: "SPoMi (BMA in German) is at Route d’Englisberg 11, 1763 Granges-Paccot, open weekday mornings from 08:00 to 11:30. Permit applications and renewals can be sent by post or email.",
        registrationLead: "For a stay of more than three months, the canton gives this order. First send the form “arrival declaration and application for a residence permit” with your documents to SPoMi, by post or as a PDF: europe@fr.ch for EU/EFTA citizens, spomi@fr.ch for everyone else. Then register in person at the residents’ office of your own commune within 14 days, with your passport or ID, proof of health insurance and lease. If you only move between communes in the canton, deregister at the old one and register at the new one within 14 days; the commune informs SPoMi.",
        registrationAnswer: "In person at the residents’ office of your commune, within 14 days. The residence permit application goes separately to SPoMi by post or email.",
        registrationSource: { label: "Canton of Fribourg: foreign nationals, who to contact (German/French)", url: "https://www.fr.ch/de/alltag/vorgehen-und-dokumente/auslaender/auslaendischer-staatsbuergerin-an-wen-muss-ich-mich-wenden" },
        faq: [
          { question: "Do I have to visit SPoMi in person?", answer: "Apart from a biometric appointment, only if you are leaving Switzerland for good, applying for a return visa, a refugee travel document or a passport for a foreign person, renewing an F or N permit, or have been summoned. Other permit matters can go by post or email." },
          { question: "Which phone number or email do I need?", answer: "Europe section: 026 305 15 08 (French) or 026 305 50 05 (German), europe@fr.ch. Africa, America and Asia section: 026 305 15 07 (French) or 026 305 15 02 (German), afrique-amerique-asie@fr.ch. Permits N, F and S: 026 305 15 23, section.asile@fr.ch. Send documents as PDF files." },
          { question: "Do all SPoMi counters have the same hours?", answer: "No. Swiss passports and biometrics: 08:00–11:30 and 14:00–17:00, Wednesday 07:30–18:00 without a break. Foreign workforce: Thursday only, 08:00–11:30 and 14:00–17:00." },
          { question: "How do I get a biometric appointment?", answer: "It is sent to you automatically by post. To change it, use the reservation link on the SPoMi page and the access code printed at the bottom of your notice." },
        ],
      },
      uk: {
        metaTitle: "SPoMi Fribourg (BMA): адреса, години роботи, контакти",
        heroTitle: "SPoMi Fribourg (BMA): адреса, години та документи поштою",
        heroIntro: "SPoMi — міграційний офіс кантону Фрібур: французькою Service de la population et des migrants, німецькою Amt für Bevölkerung und Migration (BMA). Він розташований на Route d’Englisberg 11 у Granges-Paccot, але більшість питань щодо дозволів можна вирішити поштою або через email. Sweezy — незалежний гід.",
        contactFirst: true,
        updatedAt: "2026-12-26",
        metaDescription: "SPoMi/BMA, міграційний офіс Фрібура: Route d’Englisberg 11, Granges-Paccot, у будні 08:00–11:30. Телефони відділів і що можна надіслати поштою.",
        heading: "SPoMi Fribourg: адреса, телефон і години роботи",
        body: "SPoMi (німецькою BMA) працює на Route d’Englisberg 11, 1763 Granges-Paccot, у будні з 08:00 до 11:30. Заяви на дозвіл і його продовження можна надіслати поштою або через email.",
        registrationLead: "Для проживання понад три місяці кантон вказує такий порядок. Спершу надішліть до SPoMi бланк «заява про прибуття та дозвіл на проживання» з документами, поштою або у PDF: europe@fr.ch для громадян ЄС/ЄАВТ, spomi@fr.ch для всіх інших. Потім протягом 14 днів особисто зареєструйтеся в Einwohnerkontrolle (contrôle des habitants) своєї громади: візьміть паспорт або ID, підтвердження медичного страхування та договір оренди. Якщо ви лише змінюєте громаду в межах кантону, зніміться з реєстрації у старій і протягом 14 днів зареєструйтеся в новій; SPoMi повідомить сама громада.",
        registrationAnswer: "Особисто у своїй громаді, протягом 14 днів. Заяву на дозвіл проживання надсилають окремо до SPoMi поштою або через email.",
        registrationSource: { label: "Кантон Фрібур: до кого звертатися іноземцям (німецькою/французькою)", url: "https://www.fr.ch/de/alltag/vorgehen-und-dokumente/auslaender/auslaendischer-staatsbuergerin-an-wen-muss-ich-mich-wenden" },
        faq: [
          { question: "Чи треба особисто йти до SPoMi?", answer: "Крім запису на біометрію, лише якщо ви остаточно виїжджаєте зі Швейцарії, просите візу на повернення, проїзний документ біженця або паспорт для іноземця, продовжуєте посвідчення F чи N або отримали виклик. Решту питань вирішують поштою або через email." },
          { question: "Куди звертатися зі статусом S?", answer: "До відділу посвідчень N, F і S: телефон 026 305 15 23, email section.asile@fr.ch. Документи надсилайте у форматі PDF." },
          { question: "Що буде зі статусом S після п’яти років?", answer: "За інформацією SPoMi, після п’яти років у Швейцарії зі статусом S люди мають право на дозвіл на проживання. Його видають автоматично, якщо закон не зміниться, і він залишається прив’язаним до статусу захисту. Подробиці — у новинах на сторінці SPoMi." },
          { question: "Чи однакові години в усіх відділах?", answer: "Ні. Швейцарські паспорти та біометрія: 08:00–11:30 і 14:00–17:00, у середу 07:30–18:00 без перерви. Іноземна робоча сила: лише четвер, 08:00–11:30 і 14:00–17:00." },
          { question: "Як отримати запис на біометрію?", answer: "Запрошення автоматично надходить поштою. Щоб змінити дату, скористайтеся посиланням на сторінці SPoMi та кодом унизу вашого повідомлення." },
        ],
      },
      de: {
        metaTitle: "Migrationsamt Fribourg (BMA/SPoMi): Adresse, Öffnungszeiten",
        heroTitle: "Migrationsamt Freiburg / Fribourg: BMA (SPoMi)",
        heroIntro: "Das Migrationsamt des Kantons Freiburg heisst Amt für Bevölkerung und Migration (BMA), auf Französisch Service de la population et des migrants (SPoMi). Es ist an der Route d’Englisberg 11 in Granges-Paccot; die meisten Anliegen können Sie aber per Post oder E-Mail erledigen. Sweezy ist ein unabhängiger Ratgeber.",
        contactFirst: true,
        updatedAt: "2026-12-26",
        metaDescription: "Amt für Bevölkerung und Migration Freiburg (BMA/SPoMi): Route d’Englisberg 11, Granges-Paccot, werktags 8.00–11.30 Uhr. Telefonnummern und Ablauf per Post.",
        heading: "Amt für Bevölkerung und Migration Freiburg: Adresse, Telefon, Öffnungszeiten",
        body: "Das BMA (SPoMi) ist an der Route d’Englisberg 11, 1763 Granges-Paccot, und hat werktags von 8.00 bis 11.30 Uhr offen. Bewilligungsgesuche und Verlängerungen können Sie per Post oder E-Mail einreichen.",
        registrationLead: "Für einen Aufenthalt von mehr als drei Monaten nennt der Kanton diese Reihenfolge. Senden Sie zuerst das Formular «Ankunftserklärung und Aufenthaltsbewilligungsgesuch» mit den Unterlagen an das BMA, per Post oder als PDF: EU/EFTA-Angehörige an europe@fr.ch, alle anderen an spomi@fr.ch. Melden Sie sich danach innerhalb von 14 Tagen persönlich bei der Einwohnerkontrolle Ihrer Gemeinde, mit Pass oder Identitätskarte, Bestätigung der Krankenversicherung und Mietvertrag. Wechseln Sie nur die Gemeinde innerhalb des Kantons, melden Sie sich am alten Ort ab und am neuen innerhalb von 14 Tagen an; die Gemeinde informiert das BMA.",
        registrationAnswer: "Persönlich bei der Einwohnerkontrolle Ihrer Gemeinde, innerhalb von 14 Tagen. Das Gesuch um die Aufenthaltsbewilligung geht separat per Post oder E-Mail an das BMA.",
        registrationSource: { label: "Kanton Freiburg: Ausländische Staatsbürger, an wen muss ich mich wenden", url: "https://www.fr.ch/de/alltag/vorgehen-und-dokumente/auslaender/auslaendischer-staatsbuergerin-an-wen-muss-ich-mich-wenden" },
        faq: [
          { question: "Muss ich persönlich zum BMA?", answer: "Ausser zum Biometrietermin nur, wenn Sie die Schweiz definitiv verlassen, ein Rückreisevisum, einen Reiseausweis für Flüchtlinge oder einen Pass für eine ausländische Person beantragen, einen Ausweis F oder N verlängern oder eine Vorladung haben. Andere Bewilligungsanliegen gehen per Post oder E-Mail." },
          { question: "Welche Telefonnummer oder E-Mail ist die richtige?", answer: "Sektor Europa: 026 305 50 05 (Deutsch), 026 305 15 08 (Französisch), europe@fr.ch. Sektor Afrika, Amerika, Asien: 026 305 15 02 (Deutsch), 026 305 15 07 (Französisch), afrique-amerique-asie@fr.ch. Ausweise N, F und S: 026 305 15 23, section.asile@fr.ch. Unterlagen bitte als PDF senden." },
          { question: "Gelten für alle Schalter dieselben Öffnungszeiten?", answer: "Nein. Schweizerpässe und Biometrie: 8.00–11.30 und 14.00–17.00 Uhr, mittwochs durchgehend 7.30–18.00 Uhr. Ausländische Arbeitskräfte: nur donnerstags, 8.00–11.30 und 14.00–17.00 Uhr." },
          { question: "Wie erhalte ich einen Biometrietermin?", answer: "Er kommt automatisch per Post. Zum Verschieben nutzen Sie den Link auf der Seite des BMA und den Zugangscode unten auf Ihrer Mitteilung." },
        ],
      },
    },
  },
};

const LANG_MAP: Record<Locale, string> = {
  en: "en-US",
  uk: "uk-UA",
  de: "de-CH",
};

function getCantonName(locale: Locale, canton: (typeof cantons)[number]) {
  if (locale === "uk") return canton.nameUk;
  if (locale === "de") return canton.nameDe;
  return canton.name;
}

function getLanguageRegion(locale: Locale, canton: (typeof cantons)[number]) {
  if (locale === "uk") return canton.languageRegionUk;
  if (locale === "de") return canton.languageRegionDe;
  return canton.languageRegion;
}

function formatPopulation(locale: Locale, value: number) {
  return new Intl.NumberFormat(
    locale === "uk" ? "uk-UA" : locale === "de" ? "de-CH" : "en-US",
  ).format(value);
}

function formatVerifiedDate(locale: Locale, value: string) {
  return new Intl.DateTimeFormat(
    locale === "uk" ? "uk-UA" : locale === "de" ? "de-CH" : "en-GB",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" },
  ).format(new Date(`${value}T00:00:00Z`));
}

export async function generateStaticParams() {
  return ["en", "uk", "de"].flatMap((locale) =>
    cantons.map((canton) => ({ locale, canton: canton.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; canton: string };
}): Promise<Metadata> {
  if (!isLocale(params.locale)) return {};

  const canton = getCantonBySlug(params.canton);
  if (!canton) return {};

  const locale = params.locale;
  const copy = COPY[locale];
  const name = getCantonName(locale, canton);
  const canonicalUrl = `${BASE_URL}/${locale}/guides/${canton.slug}`;
  const ogImageUrl = `${canonicalUrl}/opengraph-image`;

  // Use keyword-rich meta for the 6 priority cantons (EN + UK)
  const rich = RICH_CANTONS[canton.slug];
  const richLocale = rich && (locale === "en" || locale === "uk") ? rich[locale] : null;
  const officeSpotlight = OFFICE_SPOTLIGHTS[canton.slug as keyof typeof OFFICE_SPOTLIGHTS];
  const officeCopy = officeSpotlight?.copy[locale];
  const metaTitle = richLocale?.metaTitle ?? officeCopy?.metaTitle ?? copy.title(name);
  const metaDescription = richLocale?.metaDescription ?? officeCopy?.metaDescription ?? copy.description(name, canton.capital);

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: buildLocaleAlternates(locale, `/guides/${canton.slug}`),
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: canonicalUrl,
      siteName: "Sweezy",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
      locale: locale === "uk" ? "uk_UA" : locale === "de" ? "de_DE" : "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default function CantonGuidePage({
  params,
}: {
  params: { locale: string; canton: string };
}) {
  if (!isLocale(params.locale)) notFound();

  const canton = getCantonBySlug(params.canton);
  if (!canton) notFound();

  const locale = params.locale;
  const copy = COPY[locale];
  const name = getCantonName(locale, canton);
  const regionalPlaces = travelDestinations.filter((place) => place.cantonGuideSlug === canton.slug).slice(0, 3);
  const canonicalUrl = `${BASE_URL}/${locale}/guides/${canton.slug}`;
  const breadcrumbItems = [
    { name: copy.home, url: `/${locale}` },
    { name: copy.guides, url: `/${locale}/guides` },
    { name, url: canonicalUrl },
  ];

  // Check for rich content (EN + UK only for the 6 priority cantons)
  const richData = RICH_CANTONS[canton.slug];
  const rich = richData && (locale === "en" || locale === "uk") ? richData[locale] : null;
  const officeSpotlight = OFFICE_SPOTLIGHTS[canton.slug as keyof typeof OFFICE_SPOTLIGHTS];
  const officeCopy = officeSpotlight?.copy[locale];
  const officeFaq = officeSpotlight && officeCopy
    ? [
        {
          question: locale === "uk" ? "Де реєструвати адресу?" : locale === "de" ? "Wo melde ich den Wohnsitz an?" : "Where do I register my address?",
          answer: officeCopy.registrationAnswer ?? officeCopy.registrationLead ?? (locale === "uk" ? "У Einwohnerkontrolle вашої громади. Міграційний відділ кантону відповідає за міграційні питання та дозволи." : locale === "de" ? "Bei der Einwohnerkontrolle Ihrer Gemeinde. Die kantonale Migrationsstelle bearbeitet ausländerrechtliche und Bewilligungsfragen." : "At your municipality's residents office. The canton migration division handles migration and residence-permit matters."),
        },
        {
          question: locale === "uk" ? "За який регіон відповідає офіс?" : locale === "de" ? "Für welche Region ist die Stelle zuständig?" : "Which region does this office serve?",
          answer: locale === "uk" ? `Це кантональна служба для ${officeSpotlight.regionName}; офіс розташований у ${officeSpotlight.addressLocality}.` : locale === "de" ? `Die kantonale Stelle ist für ${officeSpotlight.regionName} zuständig und befindet sich in ${officeSpotlight.addressLocality}.` : `This canton authority serves ${officeSpotlight.regionName} and is located in ${officeSpotlight.addressLocality}.`,
        },
        ...(officeCopy.faq ?? []),
      ]
    : [];

  /* ── Schema.org ──────────────────────────────────────────────────────────── */
  const placeJsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    name,
    url: canonicalUrl,
    address: {
      "@type": "PostalAddress",
      addressRegion: canton.nameDe,
      addressCountry: "CH",
    },
    containedInPlace: { "@type": "Country", name: "Switzerland" },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Capital", value: canton.capital },
      { "@type": "PropertyValue", name: "Population", value: canton.population },
      { "@type": "PropertyValue", name: "Language region", value: getLanguageRegion(locale, canton) },
    ],
  };

  const faqJsonLd = rich
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: rich.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }
    : null;
  const guideJsonLd = rich
    ? {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: rich.h1,
        description: rich.metaDescription,
        url: canonicalUrl,
        inLanguage: locale === "uk" ? "uk" : locale === "de" ? "de" : "en",
        dateModified: rich.reviewedAt,
        about: {
          "@type": "Place",
          name,
        },
        ...(rich.officialSources?.length
          ? { citation: rich.officialSources.map((source) => source.url) }
          : {}),
      }
    : null;
  const officeJsonLd = officeSpotlight && officeCopy ? {
    "@context": "https://schema.org",
    "@type": "GovernmentOffice",
    name: officeSpotlight.name,
    description: officeCopy.body,
    url: officeSpotlight.website,
    telephone: officeSpotlight.phone,
    ...(officeSpotlight.email ? { email: officeSpotlight.email } : {}),
    address: {
      "@type": "PostalAddress",
      ...(officeSpotlight.streetAddress ? { streetAddress: officeSpotlight.streetAddress } : {}),
      postalCode: officeSpotlight.postalCode,
      addressLocality: officeSpotlight.addressLocality,
      addressCountry: "CH",
    },
    ...(officeSpotlight.hours ? {
      openingHoursSpecification: officeSpotlight.hours.spec.map((slot) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: slot.days.map((day) => `https://schema.org/${day}`),
        opens: slot.opens,
        closes: slot.closes,
      })),
    } : {}),
    areaServed: { "@type": "AdministrativeArea", name: officeSpotlight.regionName },
  } : null;
  const officeGuideJsonLd = officeSpotlight && officeCopy && !rich ? {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: officeCopy.metaTitle,
    description: officeCopy.metaDescription,
    url: canonicalUrl,
    inLanguage: locale,
    dateModified: officeCopy.updatedAt ?? officeSpotlight.verifiedAt,
    citation: [officeSpotlight.website, ...(officeCopy.registrationSource ? [officeCopy.registrationSource.url] : [])],
    about: { "@type": "GovernmentOffice", name: officeSpotlight.name, url: officeSpotlight.website },
  } : null;
  const officeFaqJsonLd = officeSpotlight && officeCopy && !rich ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: officeFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  } : null;
  const cantonImage = getCantonImage(canton.slug);

  /* ── Shared header ───────────────────────────────────────────────────────── */
  const header = (
    <header className={styles.head} data-photo={cantonImage ? "true" : undefined}>
      <div className={styles.headCopy}>
        <p className={kit.kicker}>Sweezy canton route · CH</p>
        <DisplayTitle
          as="h1"
          size="page"
          className={styles.headTitle}
          title={rich ? rich.h1 : officeCopy?.heroTitle ?? copy.title(name).replace(" | Sweezy", "")}
        />
        <p className={kit.sub}>{rich ? rich.intro : officeCopy?.heroIntro ?? (officeCopy?.heroTitle ? officeCopy.metaDescription : copy.description(name, canton.capital))}</p>
        <dl className={styles.stats}>
          <div>
            <dt>{copy.capital}</dt>
            <dd>{canton.capital}</dd>
          </div>
          <div>
            <dt>{copy.population}</dt>
            <dd>{formatPopulation(locale, canton.population)}</dd>
          </div>
          <div>
            <dt>{copy.languageRegion}</dt>
            <dd>{getLanguageRegion(locale, canton)}</dd>
          </div>
        </dl>
      </div>
      {cantonImage ? (
        <div className={styles.headPhoto}>
          <Image src={cantonImage} alt={getCantonImageAlt(locale, name)} fill priority sizes="(max-width: 900px) 100vw, 46vw" />
        </div>
      ) : null}
    </header>
  );

  const appCard = (
    <section className={styles.appCard}>
      <div>
        <h2>Sweezy</h2>
        <p>{copy.ctaLead(name)}</p>
      </div>
      <a
        href={appStoreLink("canton-guide")}
        data-placement="canton-guide"
        target="_blank"
        rel="noreferrer noopener"
        className={kit.btnLime}
      >
        {copy.download}
      </a>
    </section>
  );

  /* ── Rich body ───────────────────────────────────────────────────────────── */
  const richBody = rich && richData ? (
    <div className={styles.guide}>
      {rich.arrivalPlan && (
        <nav aria-label={rich.arrivalPlan.title}>
          <h2>{rich.arrivalPlan.title}</h2>
          <ol className={styles.steps}>
            {rich.arrivalPlan.steps.map((step) => (
              <li key={step.href}>
                <div>
                  <a href={step.href}>{step.title}</a>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </nav>
      )}
      {/* Registration */}
      <section id="registration">
        <h2>{rich.sectionRegistration}</h2>
        <p className={styles.text}>{rich.registrationLead}</p>
        <div className={styles.card}>
          <p className={styles.cardTitle}>{rich.registrationOfficeName}</p>
          <p>{rich.registrationOfficeAddress}</p>
          <a
            href={rich.registrationOfficeWebsite.startsWith("http") ? rich.registrationOfficeWebsite : `https://${rich.registrationOfficeWebsite}`}
            target="_blank"
            rel="noreferrer noopener"
            className={styles.inline}
          >
            {rich.registrationOfficeWebsite}
          </a>
        </div>
        <p className={styles.small}>{rich.deadline}</p>
        <p className={styles.text}><strong>{rich.requiredDocs}</strong></p>
        <ol className={styles.list}>
          {rich.registrationDocs.map((doc) => (
            <li key={doc}>{doc}</li>
          ))}
        </ol>
      </section>

      {/* Permit */}
      <section id="permit">
        <h2>{rich.sectionPermit}</h2>
        <p className={styles.text}>{rich.permitLead}</p>
        {rich.permitStatusSNote && (
          <div className={styles.card}>
            <span className={styles.tag}>Status S:</span>
            {rich.permitStatusSNote}{" "}
            {locale === "uk" && (
              <Link
                href="/uk/blog/status-s-shveytcariya-povnyy-gid"
                className={styles.inline}
              >
                Повний гід по статусу S →
              </Link>
            )}
          </div>
        )}
      </section>

      {/* Health insurance */}
      <section id="health-insurance">
        <h2>{rich.sectionHealth}</h2>
        <p className={styles.small}>{rich.avgPremium}</p>
        <p className={styles.figure}>{rich.healthPremium}</p>
        <p className={styles.text}>{rich.healthSubsidyInfo}</p>
        <p className={styles.small}>{rich.healthHospitalNote}</p>
      </section>

      {/* Language courses */}
      <section>
        <h2>{rich.sectionCourses}</h2>
        <ul className={styles.cards}>
          {rich.courses.map((course) => (
            <li key={course.name}>
              <p>{course.name}</p>
              <p>{course.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Housing */}
      <section id="housing">
        <h2>{rich.sectionHousing}</h2>
        <p className={styles.small}>{rich.avgRent}</p>
        <p className={styles.figure}>{rich.housingAvgRent}</p>
        <p className={styles.text}>{rich.housingAidInfo}</p>
        <div className={styles.chips}>
          {rich.housingPortals.map((portal) => (
            <span key={portal}>{portal}</span>
          ))}
        </div>
      </section>

      {/* Contacts table */}
      <section>
        <h2>{rich.sectionContacts}</h2>
        <div className={styles.table}>
          <table>
            <thead>
              <tr>
                <th>{rich.colOffice}</th>
                <th>{rich.colAddress}</th>
                <th>{rich.colPhone}</th>
                <th>{rich.colWebsite}</th>
              </tr>
            </thead>
            <tbody>
              {richData.contacts.map((c) => (
                <tr key={c.office}>
                  <td>{c.office}</td>
                  <td>{c.address}</td>
                  <td>{c.phone}</td>
                  <td>
                    <a
                      href={c.website.startsWith("http") ? c.website : `https://${c.website}`}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={styles.inline}
                    >
                      {c.website}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Blog cross-links */}
      {rich.blogLinks.length > 0 && (
        <section className={styles.linksCard}>
          <h2>
            {locale === "uk" ? "Читайте також" : "Further reading"}
          </h2>
          <ul>
            {rich.blogLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  {link.label} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* FAQ */}
      <section>
        <h2>{rich.sectionFaq}</h2>
        <div className={styles.faq}>
          {rich.faq.map((item) => (
            <div key={item.q}>
              <p>{item.q}</p>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Other priority cantons */}
      <section>
        <h2>{rich.sectionOtherCantons}</h2>
        <p className={styles.small}>{rich.sectionOtherCantonsDesc}</p>
        <div className={styles.chips}>
          {PRIORITY_CANTON_SLUGS.filter((s) => s !== canton.slug).map((slug) => {
            const label =
              PRIORITY_CANTON_NAMES[slug][locale === "uk" ? "uk" : "en"];
            return (
              <Link
                key={slug}
                href={`/${locale}/guides/${slug}`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Download CTA */}
      {appCard}
    </div>
  ) : null;

  const officeContact = officeSpotlight && officeCopy ? (
        <section id="migration-office-contact" className={styles.office}>
          <h2>{officeCopy.heading}</h2>
          <p className={styles.text}>{officeCopy.body}</p>
          <dl className={styles.facts}>
            <div>
              <dt>{locale === "de" ? "Zuständige Stelle" : locale === "uk" ? "Служба" : "Office"}</dt>
              <dd>{officeSpotlight.name}</dd>
            </div>
            <div>
              <dt>{locale === "de" ? "Adresse" : locale === "uk" ? "Адреса" : "Address"}</dt>
              <dd style={{ hyphens: "auto" }}>{officeSpotlight.location}</dd>
            </div>
            <div>
              <dt>{locale === "de" ? "Telefon" : locale === "uk" ? "Телефон" : "Phone"}</dt>
              <dd><a href={`tel:${officeSpotlight.phone.replace(/\s/g, "")}`}>{officeSpotlight.phone}</a></dd>
            </div>
            {officeSpotlight.email ? <div>
              <dt>Email</dt>
              <dd><a href={`mailto:${officeSpotlight.email}`}>{officeSpotlight.email}</a></dd>
            </div> : null}
            {officeSpotlight.hours ? <div>
              <dt>{locale === "de" ? "Öffnungszeiten" : locale === "uk" ? "Години роботи" : "Opening hours"}</dt>
              <dd>{officeSpotlight.hours.label[locale]}</dd>
            </div> : null}
          </dl>
          {officeSpotlight.hours ? <p className={styles.small}>{locale === "de" ? "An Feiertagen und in den Ferien können andere Zeiten gelten. Prüfen Sie vor dem Besuch die Kantonsseite." : locale === "uk" ? "На свята та під час канікул графік може бути іншим. Перед візитом перевірте сторінку кантону." : "Hours can differ around public holidays and school breaks. Check the canton’s page before you go."}</p> : null}
          <div className={styles.officeActions}>
            <a
              href={officeSpotlight.website}
              target="_blank"
              rel="noreferrer noopener"
              className={kit.btnDark}
            >
              {locale === "de" ? "Offizielle Kantonsseite" : locale === "uk" ? "Офіційна сторінка кантону" : "Official canton source"} →
            </a>
            <p>{locale === "uk" ? "Контакти перевірено" : locale === "de" ? "Kontakte geprüft" : "Contact details verified"}: <time dateTime={officeSpotlight.verifiedAt}>{formatVerifiedDate(locale, officeSpotlight.verifiedAt)}</time></p>
          </div>
          <div className={styles.officeFaq}>
            {officeFaq.map((item) => <div key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></div>)}
          </div>
        </section>
      ) : null;

  /* ── Generic body (all other cantons) ───────────────────────────────────── */
  const genericBody = (
    <div className={styles.guide}>
      {officeCopy?.contactFirst ? officeContact : null}
      <section>
        <h2>{copy.overview}</h2>
        <p className={styles.text}>
          {copy.overviewLead(
            name,
            canton.capital,
            formatPopulation(locale, canton.population),
            getLanguageRegion(locale, canton),
          )}
        </p>
      </section>

      <section>
        <h2>{copy.registration}</h2>
        <p className={styles.text}>
          {officeCopy?.registrationLead ?? copy.registrationLead(name, canton.capital)}
        </p>
        {officeCopy?.registrationSource ? <p className={styles.small}><a href={officeCopy.registrationSource.url} target="_blank" rel="noreferrer noopener" className={styles.inline}>{officeCopy.registrationSource.label} ↗</a></p> : null}
        <ul className={styles.list}>
          <li>{copy.reg1}</li>
          <li>{copy.reg2}</li>
          <li>{copy.reg3}</li>
        </ul>
      </section>

      {!officeCopy?.contactFirst ? officeContact : null}

      <section>
        <h2>{copy.services}</h2>
        <p className={styles.text}>
          {copy.servicesLead(name, canton.capital)}
        </p>
        <ul className={styles.list}>
          <li>{copy.srv1}</li>
          <li>{copy.srv2}</li>
          <li>{copy.srv3}</li>
          <li>{copy.srv4}</li>
        </ul>
      </section>

      <section>
        <h2>{copy.whySweezy}</h2>
        <p className={styles.text}>{copy.sweezyLead(name)}</p>
        <p className={styles.text}>{copy.workflowLead(name)}</p>
        {locale === "en" && canton.slug === "zurich" ? (
          <div className={`${styles.linksCard} ${styles.linksSpaced}`}>
            <h2>Useful links for Zurich expats</h2>
            <p>
              Read the in-depth{" "}
              <Link
                href="/en/guides/zurich"
                className={styles.inline}
              >
                Zurich registration and moving guide
              </Link>{" "}
              for district-by-district registration advice, housing tips, transport costs, and
              first-week priorities.
            </p>
            <p>
              For the broader Swiss process, start with{" "}
              <Link
                href="/en/blog/how-to-register-switzerland"
                className={styles.inline}
              >
                How to Register in Switzerland
              </Link>
              .
            </p>
            <p>
              Continue with the <Link href="/en/blog/swiss-tax-return-2026" className={styles.inline}>Swiss tax return guide</Link>, <Link href="/en/blog/how-to-find-job-switzerland-foreigner" className={styles.inline}>job-search guide</Link>, and <Link href="/en/blog/swiss-residence-permit-guide" className={styles.inline}>residence permit guide</Link>.
            </p>
          </div>
        ) : null}
      </section>

      <section className={styles.strip}>
        <p>
          {locale === "uk"
            ? "Читайте більше порад у нашому блозі"
            : locale === "de"
              ? "Lesen Sie weitere Tipps in unserem Blog"
              : "Read more tips on our blog"}
        </p>
        <Link
          href={`/${locale}/blog`}
          className={kit.btnDark}
        >
          {locale === "uk" ? "Блог" : "Blog"} →
        </Link>
      </section>

      <section>
        <h2>{locale === "uk" ? "Наступні практичні кроки" : locale === "de" ? "Nächste praktische Schritte" : "Next practical steps"}</h2>
        <div className={styles.cards}>
          {SEO_CLUSTERS[locale].map((cluster) => <Link key={cluster.key} href={cluster.href}><strong>{cluster.title}</strong><span>{cluster.description}</span></Link>)}
        </div>
      </section>

      {appCard}
    </div>
  );

  return (
    <main lang={locale} className={styles.page}>
      <JsonLd data={placeJsonLd} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}
      {guideJsonLd && <JsonLd data={guideJsonLd} />}
      {officeJsonLd && <JsonLd data={officeJsonLd} />}
      {officeGuideJsonLd && <JsonLd data={officeGuideJsonLd} />}
      {officeFaqJsonLd && <JsonLd data={officeFaqJsonLd} />}
      <article>
        <Breadcrumb items={breadcrumbItems} />
        {header}
        {rich?.summaryAnswer ? (
          <section className={styles.answer} aria-labelledby="canton-short-answer">
            <div className={styles.answerMain}>
              <p className={kit.kicker}>
                {locale === "uk" ? "Коротка відповідь" : "Short answer"}
              </p>
              <h2 id="canton-short-answer">{rich.summaryAnswer}</h2>
              <dl className={styles.facts}>
                {rich.appliesTo ? (
                  <div>
                    <dt>{locale === "uk" ? "Для кого" : "Applies to"}</dt>
                    <dd>{rich.appliesTo}</dd>
                  </div>
                ) : null}
                {rich.jurisdiction ? (
                  <div>
                    <dt>{locale === "uk" ? "Юрисдикція" : "Jurisdiction"}</dt>
                    <dd>{rich.jurisdiction}</dd>
                  </div>
                ) : null}
                {rich.reviewedAt ? (
                  <div>
                    <dt>{locale === "uk" ? "Перевірено" : "Last reviewed"}</dt>
                    <dd>
                      <time dateTime={rich.reviewedAt}>
                        {new Intl.DateTimeFormat(locale === "uk" ? "uk-UA" : "en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        }).format(new Date(rich.reviewedAt))}
                      </time>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>
            <div className={styles.answerSide}>
              <div>
                <p className={kit.kicker}>
                  {locale === "uk" ? "Офіційні джерела" : "Official sources"}
                </p>
                <ol className={styles.sourceList}>
                  {rich.officialSources?.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noreferrer noopener">
                        {source.name} <span aria-hidden>↗</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        ) : null}
        {officeSpotlight && officeCopy ? (
          <section className={styles.answer} aria-labelledby="office-short-answer">
            <div className={styles.answerMain}>
              <p className={kit.kicker}>{locale === "uk" ? "Коротка відповідь" : locale === "de" ? "Kurzantwort" : "Short answer"}</p>
              <h2 id="office-short-answer">{officeCopy.body}</h2>
              <dl className={styles.facts}>
                <div><dt>{locale === "uk" ? "Застосовується до" : locale === "de" ? "Gilt für" : "Applies to"}</dt><dd>{officeSpotlight.regionName}</dd></div>
                <div><dt>{locale === "uk" ? "Відповідальний орган" : locale === "de" ? "Zuständige Stelle" : "Responsible office"}</dt><dd>{officeSpotlight.name}</dd></div>
                {rich ? <div><dt>{locale === "uk" ? "Адреса" : "Address"}</dt><dd>{officeSpotlight.location}</dd></div> : null}
                {rich ? <div><dt>{locale === "uk" ? "Телефон" : "Phone"}</dt><dd><a href={`tel:${officeSpotlight.phone.replace(/\s/g, "")}`}>{officeSpotlight.phone}</a></dd></div> : null}
                {rich && officeSpotlight.hours ? <div><dt>{locale === "uk" ? "Години роботи" : "Opening hours"}</dt><dd>{officeSpotlight.hours.label[locale]}</dd></div> : null}
                <div><dt>{locale === "uk" ? "Перевірено" : locale === "de" ? "Geprüft" : "Last reviewed"}</dt><dd><time dateTime={officeSpotlight.verifiedAt}>{formatVerifiedDate(locale, officeSpotlight.verifiedAt)}</time></dd></div>
              </dl>
            </div>
            <div className={styles.answerSide}>
              <div>
                <p className={kit.kicker}>{locale === "uk" ? "Офіційне джерело" : locale === "de" ? "Offizielle Quelle" : "Official source"}</p>
                <ol className={styles.sourceList}><li><a href={officeSpotlight.website} target="_blank" rel="noreferrer noopener">{officeSpotlight.name} <span aria-hidden>↗</span></a></li>{officeCopy.registrationSource ? <li><a href={officeCopy.registrationSource.url} target="_blank" rel="noreferrer noopener">{officeCopy.registrationSource.label} <span aria-hidden>↗</span></a></li> : null}</ol>
              </div>
            </div>
          </section>
        ) : null}
        <div className={styles.reading}>
          <div className={styles.guide}>
            {rich ? richBody : genericBody}
            {regionalPlaces.length ? (
              <section className={styles.places}>
                <p className={kit.kicker}>{locale === "uk" ? "Місця цього кантону" : locale === "de" ? "Orte in diesem Kanton" : "Places in this canton"}</p>
                <h2>{locale === "uk" ? `Сплануйте поїздку в кантоні ${name}` : locale === "de" ? `Ausflug im Kanton ${name} planen` : `Plan a trip in ${name}`}</h2>
                <div className={styles.cards}>
                  {regionalPlaces.map((place) => <Link key={place.slug} href={`/${locale}/places/${place.slug}`}><strong>{place.title[locale]}</strong><span>{place.summary[locale]}</span><span className={styles.cardsMore}>{locale === "uk" ? "Відкрити гід місця" : locale === "de" ? "Ortsguide öffnen" : "Open place guide"} →</span></Link>)}
                </div>
                <div className={kit.actions}>
                  <Link href={`/${locale}/planning`} className={kit.btnDark}>{locale === "uk" ? "Планувальник подорожі" : locale === "de" ? "Reiseplaner" : "Travel planner"} →</Link>
                </div>
              </section>
            ) : null}
          </div>
          <aside className={styles.toc}>
            <h2>{locale === "uk" ? "У цьому гіді" : locale === "de" ? "In diesem Ratgeber" : "In this guide"}</h2>
            <nav aria-label={locale === "uk" ? "Навігація гідом" : locale === "de" ? "Ratgeber-Navigation" : "Guide navigation"}>
              {rich && <><a href="#registration">{copy.registration}</a><a href="#permit">{locale === "uk" ? "Дозвіл на перебування" : locale === "de" ? "Aufenthaltsbewilligung" : "Residence permit"}</a><a href="#health-insurance">{locale === "uk" ? "Медичне страхування" : locale === "de" ? "Krankenversicherung" : "Health insurance"}</a><a href="#housing">{locale === "uk" ? "Житло" : locale === "de" ? "Wohnen" : "Housing"}</a></>}
              <Link href={`/${locale}/resources`}>{locale === "uk" ? "Безкоштовні PDF-мінігіди" : locale === "de" ? "Kostenlose PDF-Ratgeber" : "Free PDF mini guides"}</Link>
              <Link href={`/${locale}/countries`}>{locale === "uk" ? "Інші країни DACH" : locale === "de" ? "Weitere DACH-Länder" : "Other DACH countries"}</Link>
            </nav>
            <p>{locale === "uk" ? "Офіційні джерела та місцеві контакти — у відповідних розділах гіда." : locale === "de" ? "Offizielle Quellen und lokale Kontakte stehen im jeweiligen Abschnitt." : "Official sources and local contacts are linked in the relevant sections."}</p>
          </aside>
        </div>
      </article>
      <div className={styles.bleed}><StarterKitBanner locale={locale} /></div>
    </main>
  );
}
