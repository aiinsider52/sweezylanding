"use client";

import Link from "next/link";
import { LegalPageShell } from "../components/LegalPageShell";
import { useLocale } from "../../lib/locale-context";

const WEBSITE_METRICS = {
  en: { title: "Website measurements", text: "Optional usage measurements start only after you allow analytics. A random identifier in sessionStorage links page views, a source category, PDF requests, PDF receipt in your browser and onward app, community or provider clicks within that browser tab. These event records contain no IP addresses, full referrer URLs, query strings or message contents. Receiving a PDF does not prove it was saved; clicks do not confirm an install, call or booking. The consent choice is stored in localStorage for up to 180 days; local event files are retained for up to 90 days. Withdraw consent using Analytics settings at the bottom left: future usage events stop and the tab identifier is removed. Technical performance and error logs are separate. Hosting services can maintain their own access logs." },
  uk: { title: "Вимірювання на сайті", text: "Вимірювання використання починаються лише після згоди на аналітику. Випадковий ідентифікатор у sessionStorage пов’язує перегляди, категорію джерела, запити й отримання PDF браузером та переходи до застосунку, спільноти або виконавця в межах вкладки. У ці записи не додаються IP-адреси, повні URL джерел, параметри запитів або тексти повідомлень. Отримання PDF не підтверджує збереження; перехід не підтверджує встановлення, дзвінок чи запис. Вибір згоди зберігається в localStorage до 180 днів, локальні файли подій — до 90 днів. Згоду можна відкликати через налаштування аналітики внизу ліворуч: нові події припиняються, ідентифікатор вкладки видаляється. Технічні показники й помилки записуються окремо. Хостинг може вести власні журнали доступу." },
  de: { title: "Messungen auf der Website", text: "Nutzungsmessungen beginnen erst nach Ihrer Zustimmung. Eine zufällige Kennung im sessionStorage verbindet Seitenaufrufe, eine Herkunftskategorie, PDF-Anfragen, den PDF-Empfang im Browser sowie App-, Community- und Anbieter-Klicks innerhalb dieses Tabs. Diese Datensätze enthalten keine IP-Adressen, vollständigen Herkunfts-URLs, Abfrageparameter oder Nachrichteninhalte. Der PDF-Empfang bestätigt keine Speicherung; Klicks bestätigen keine Installation, keinen Anruf und keine Buchung. Die Auswahl bleibt bis zu 180 Tage im localStorage, lokale Ereignisdateien bis zu 90 Tage. Über die Analyse-Einstellungen unten links können Sie widerrufen: Weitere Nutzungsereignisse stoppen und die Tab-Kennung wird gelöscht. Technische Leistungs- und Fehlerprotokolle sind getrennt. Hostingdienste können eigene Zugriffsprotokolle führen." },
};

// What the app really stores and passes on. Keep in step with the privacy screen in the app.
const APP_DATA = {
  en: {
    title: "2.3 What this means in the app",
    items: [
      ["Account:", "name, email, country, city and residence status from your profile. If you sign in with Apple or Google, also the identifier they give us."],
      ["What you publish or send:", "listings, events, reviews, bookings, job applications and chats, with the photos, voice messages, files and phone numbers you add."],
      ["Chat photos and voice messages:", "only the person you write to sees them. If someone reports one, a moderator looks at it. Removed ones leave our server after 7 days. They are not sent to OpenAI."],
      ["On your phone:", "your CV, scanned letters, deadlines and tax answers stay on the phone until you send them to a company or ask AI for help. The photo of a letter and your voice in the German trainer do not leave the phone."],
      ["AI help:", "when you ask for it and agree, the text of a letter, a CV, a question or a conversation goes through our server to OpenAI. Names or addresses in that text go with it. Listings, events and profiles are also checked by OpenAI before they go live."],
      ["Location:", "used on the phone to show what is nearby, only with your permission. Your exact location is not sent to our server."],
      ["Notifications:", "a device number, so that we can send them to your phone."],
      ["Payments:", "the app store handles them. We do not see your card, only whether a subscription is active."],
      ["Statistics:", "usage statistics start only if you agree. You can turn them off in the settings of the app."],
    ],
    recipients: "In the app these are OpenAI (AI answers and checks of public content), Apple and Google (sign-in, notifications, maps and payments, depending on your phone) and the hosting, file storage and email services that run our server and send your codes.",
    keep: "Your account data stays until you delete the account. A job application sent in the app loses its files, letter and contact details 30 days after a rejection and at the latest 180 days after it was sent.",
    remove: "How to delete your account and what stays afterwards:",
    removeLink: "Delete your account",
  },
  uk: {
    title: "2.3 Що це означає в застосунку",
    items: [
      ["Акаунт:", "ім’я, електронна адреса, країна, місто й статус проживання з профілю. Якщо ви входите через Apple або Google, також ідентифікатор від них."],
      ["Що ви публікуєте або надсилаєте:", "оголошення, події, відгуки, записи, відгуки на вакансії й чати разом із фото, голосовими, файлами й номерами телефону, які ви додали."],
      ["Фото й голосові в чаті:", "їх бачить лише людина, якій ви пишете. Якщо на щось поскаржилися, це перегляне модератор. Видалені зникають із нашого сервера за 7 днів. В OpenAI вони не надсилаються."],
      ["На телефоні:", "CV, відскановані листи, дедлайни й податкові відповіді лишаються на телефоні, доки ви не надішлете їх компанії або не попросите допомоги ШІ. Фото листа й ваш голос у тренажері німецької не залишають телефон."],
      ["Допомога ШІ:", "коли ви про це просите й погоджуєтеся, текст листа, CV, запитання або розмови йде через наш сервер в OpenAI. Імена й адреси з цього тексту передаються разом із ним. Оголошення, події та профілі OpenAI також перевіряє перед публікацією."],
      ["Геолокація:", "використовується на телефоні, щоб показати, що поруч, і лише з вашого дозволу. Точне місце на наш сервер не надсилається."],
      ["Сповіщення:", "номер пристрою, щоб ми могли надіслати їх на ваш телефон."],
      ["Оплата:", "її проводить магазин застосунків. Ми не бачимо вашої картки, лише чи активна підписка."],
      ["Статистика:", "збирається лише за вашої згоди. Її можна вимкнути в налаштуваннях застосунку."],
    ],
    recipients: "У застосунку це OpenAI (відповіді ШІ та перевірка публічного вмісту), Apple і Google (вхід, сповіщення, карти й оплата, залежно від телефона), а також сервіси хостингу, зберігання файлів і пошти, які тримають наш сервер і надсилають вам коди.",
    keep: "Дані акаунта зберігаються, доки ви його не видалите. З відгуку на вакансію, надісланого в застосунку, файли, лист і контакти видаляються через 30 днів після відмови, але не пізніше ніж через 180 днів після надсилання.",
    remove: "Як видалити акаунт і що залишиться після цього:",
    removeLink: "Видалити акаунт",
  },
  de: {
    title: "2.3 Was das in der App bedeutet",
    items: [
      ["Konto:", "Name, E-Mail-Adresse, Land, Ort und Aufenthaltsstatus aus Ihrem Profil. Bei der Anmeldung mit Apple oder Google auch die Kennung, die wir von dort erhalten."],
      ["Was Sie veröffentlichen oder senden:", "Inserate, Events, Bewertungen, Buchungen, Bewerbungen und Chats mit den Fotos, Sprachnachrichten, Dateien und Telefonnummern, die Sie hinzufügen."],
      ["Fotos und Sprachnachrichten im Chat:", "Nur die Person, der Sie schreiben, sieht sie. Wird etwas gemeldet, schaut es sich eine Moderatorin oder ein Moderator an. Entfernte Dateien sind nach 7 Tagen von unserem Server gelöscht. Sie gehen nicht an OpenAI."],
      ["Auf Ihrem Handy:", "Lebenslauf, gescannte Briefe, Fristen und Steuerangaben bleiben auf dem Handy, bis Sie sie an eine Firma senden oder die KI um Hilfe bitten. Das Foto eines Briefs und Ihre Stimme im Deutschtrainer verlassen das Handy nicht."],
      ["Hilfe der KI:", "Wenn Sie darum bitten und zustimmen, geht der Text eines Briefs, Lebenslaufs, einer Frage oder eines Gesprächs über unseren Server an OpenAI. Namen und Adressen in diesem Text gehen mit. Inserate, Events und Profile prüft OpenAI ausserdem vor der Veröffentlichung."],
      ["Standort:", "Er wird auf dem Handy verwendet, um zu zeigen, was in der Nähe ist, und nur mit Ihrer Erlaubnis. Ihr genauer Standort geht nicht an unseren Server."],
      ["Mitteilungen:", "eine Gerätenummer, damit wir sie an Ihr Handy senden können."],
      ["Zahlungen:", "Der App-Store wickelt sie ab. Wir sehen Ihre Karte nicht, nur ob ein Abo aktiv ist."],
      ["Statistik:", "Nutzungsstatistik beginnt erst mit Ihrer Zustimmung. Sie können sie in den Einstellungen der App ausschalten."],
    ],
    recipients: "In der App sind das OpenAI (Antworten der KI und Prüfung öffentlicher Inhalte), Apple und Google (Anmeldung, Mitteilungen, Karten und Zahlungen, je nach Handy) sowie die Dienste für Hosting, Dateispeicher und E-Mail, die unseren Server betreiben und Ihre Codes senden.",
    keep: "Kontodaten bleiben, bis Sie das Konto löschen. Bei einer Bewerbung aus der App löschen wir Dateien, Brief und Kontaktdaten 30 Tage nach einer Absage, spätestens 180 Tage nach dem Senden.",
    remove: "So löschen Sie Ihr Konto, und das bleibt danach:",
    removeLink: "Konto löschen",
  },
} as const;

export default function PrivacyPolicy() {
  const { t, locale } = useLocale();
  const websiteMetrics = WEBSITE_METRICS[locale];
  const appData = APP_DATA[locale];

  return (
    <LegalPageShell
      document="privacy"
      label={t("privacyPage.label")}
      title={t("privacyPage.title")}
      lastUpdated={locale === "uk" ? "Останнє оновлення: 29 грудня 2026" : locale === "de" ? "Zuletzt aktualisiert: 29. Dezember 2026" : "Last updated: December 29, 2026"}
    >
      <section><h2>{t("privacyPage.s1Title")}</h2><p>{t("privacyPage.s1Text")}</p></section>
      <section>
        <h2>{t("privacyPage.s2Title")}</h2>
        <h3>{t("privacyPage.s2aTitle")}</h3>
        <ul>
          <li><strong>{t("privacyPage.s2aItem1Label")}</strong> {t("privacyPage.s2aItem1Text")}</li>
          <li><strong>{t("privacyPage.s2aItem2Label")}</strong> {t("privacyPage.s2aItem2Text")}</li>
        </ul>
        <h3>{t("privacyPage.s2bTitle")}</h3>
        <ul>
          <li><strong>{t("privacyPage.s2bItem1Label")}</strong> {t("privacyPage.s2bItem1Text")}</li>
          <li><strong>{t("privacyPage.s2bItem2Label")}</strong> {t("privacyPage.s2bItem2Text")}</li>
          <li><strong>{t("privacyPage.s2bItem3Label")}</strong> {t("privacyPage.s2bItem3Text")}</li>
        </ul>
        <h3>{appData.title}</h3>
        <ul>{appData.items.map(([label, text]) => <li key={label}><strong>{label}</strong> {text}</li>)}</ul>
      </section>
      <section><h2>{websiteMetrics.title}</h2><p>{websiteMetrics.text}</p></section>
      <section>
        <h2>{t("privacyPage.s3Title")}</h2>
        <p>{t("privacyPage.s3Intro")}</p>
        <ul>
          <li>{t("privacyPage.s3Item1")}</li>
          <li>{t("privacyPage.s3Item2")}</li>
          <li>{t("privacyPage.s3Item3")}</li>
          <li>{t("privacyPage.s3Item4")}</li>
          <li>{t("privacyPage.s3Item5")}</li>
          <li>{t("privacyPage.s3Item6")}</li>
        </ul>
      </section>
      <section>
        <h2>{t("privacyPage.s4Title")}</h2>
        <p>{t("privacyPage.s4Intro")}</p>
        <ul>
          <li><strong>{t("privacyPage.s4Item1Label")}</strong> {t("privacyPage.s4Item1Text")}</li>
          <li><strong>{t("privacyPage.s4Item2Label")}</strong> {t("privacyPage.s4Item2Text")}</li>
          <li><strong>{t("privacyPage.s4Item3Label")}</strong> {t("privacyPage.s4Item3Text")}</li>
        </ul>
        <p>{appData.recipients}</p>
      </section>
      <section><h2>{t("privacyPage.s5Title")}</h2><p>{t("privacyPage.s5Text")}</p></section>
      <section>
        <h2>{t("privacyPage.s6Title")}</h2>
        <p>{t("privacyPage.s6Intro")}</p>
        <ul>
          <li><strong>{t("privacyPage.s6Item1Label")}</strong> {t("privacyPage.s6Item1Text")}</li>
          <li><strong>{t("privacyPage.s6Item2Label")}</strong> {t("privacyPage.s6Item2Text")}</li>
          <li><strong>{t("privacyPage.s6Item3Label")}</strong> {t("privacyPage.s6Item3Text")}</li>
          <li><strong>{t("privacyPage.s6Item4Label")}</strong> {t("privacyPage.s6Item4Text")}</li>
          <li><strong>{t("privacyPage.s6Item5Label")}</strong> {t("privacyPage.s6Item5Text")}</li>
        </ul>
        <p>{t("privacyPage.s6Outro")} <a href="mailto:support@sweezy.world">support@sweezy.world</a>.</p>
      </section>
      <section><h2>{t("privacyPage.s7Title")}</h2><p>{t("privacyPage.s7Text")}</p><p>{appData.keep}</p><p>{appData.remove} <Link href="/delete-account">{appData.removeLink}</Link></p></section>
      <section><h2>{t("privacyPage.s8Title")}</h2><p>{t("privacyPage.s8Text")}</p></section>
      <section><h2>{t("privacyPage.s9Title")}</h2><p>{t("privacyPage.s9Text")}</p></section>
      <section><h2>{t("privacyPage.s10Title")}</h2><p>{t("privacyPage.s10Text")}</p></section>
      <section>
        <h2>{t("privacyPage.s11Title")}</h2>
        <p>{t("privacyPage.s11Intro")}</p>
        <div>
          <p><strong>{t("privacyPage.emailLabel")}</strong> <a href="mailto:support@sweezy.world">support@sweezy.world</a></p>
          <p><strong>{t("privacyPage.websiteLabel")}</strong> <a href="https://sweezy.world" target="_blank" rel="noreferrer">sweezy.world</a></p>
        </div>
      </section>
    </LegalPageShell>
  );
}
