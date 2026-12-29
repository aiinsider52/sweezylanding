"use client";

import Link from "next/link";
import { LegalPageShell } from "../components/LegalPageShell";
import { useLocale } from "../../lib/locale-context";

const EMAIL = "support@sweezy.world";

const COPY = {
  en: {
    label: "Legal",
    title: "Delete your account",
    updated: "Last updated: December 29, 2026",
    intro: "You can delete your Sweezy account and its data at any time, for free. This page is for the Sweezy app on every phone.",
    appTitle: "1. In the app",
    appIntro: "This is the fastest way. The account is deleted at once.",
    appSteps: ["Open the settings in Sweezy.", "Choose “Data Management”.", "Tap “Delete Account” and confirm."],
    mailTitle: "2. Without the app",
    mailText: "Write to us from the email address of your account. We may ask you to confirm that the account is yours. We reply within 48 hours and delete the account within 30 days at the latest.",
    mailButton: "Write an email",
    mailSubject: "Delete my Sweezy account",
    mailBody: "Please delete my Sweezy account and its data. I am writing from the email address of this account.",
    goneTitle: "3. What is deleted",
    gone: [
      "Your name, email, profile and sign-in with Apple or Google",
      "Chats with their photos and voice messages, also for the other person",
      "Listings, events, reviews and the photos you uploaded",
      "Your business page with services, bookings, customers and documents",
      "Saved jobs, subscription status, the device number for notifications and usage statistics linked to your account",
    ],
    staysTitle: "4. What stays",
    stays: [
      "Bookings and requests you sent to a business stay with that business, with the name and contact you gave it. Ask the business to delete them.",
      "Places you suggested and we approved stay on the map without your name.",
      "Moderation records can stay without a link to your account.",
      "If you used a free boost or the free days of a business plan, we keep coded marks of your phone, company number, address and store number for up to 24 months. They only prevent a second free trial.",
      "Technical backups can hold the data for a short time until they are replaced.",
    ],
    subTitle: "5. Subscriptions",
    subText: "Deleting the account does not cancel a subscription. Cancel it in the settings of the store where you bought it.",
    partTitle: "6. Delete only part of your data",
    partText: "You can keep your account. In “Data Management” you can delete the data on your phone: CV, letters, appointments and deadlines. You can remove your listings and the photos and voice messages you sent one by one in the app. For anything else, write to us.",
    more: "More about your data:",
    policy: "Privacy Policy",
  },
  uk: {
    label: "Юридичне",
    title: "Видалити акаунт",
    updated: "Останнє оновлення: 29 грудня 2026",
    intro: "Ви можете будь-коли безкоштовно видалити акаунт Sweezy і його дані. Ця сторінка стосується застосунку Sweezy на всіх телефонах.",
    appTitle: "1. У застосунку",
    appIntro: "Це найшвидший спосіб. Акаунт видаляється одразу.",
    appSteps: ["Відкрийте налаштування у Sweezy.", "Виберіть «Управління даними».", "Натисніть «Видалити акаунт» і підтвердьте."],
    mailTitle: "2. Без застосунку",
    mailText: "Напишіть нам з електронної адреси вашого акаунта. Ми можемо попросити підтвердити, що акаунт ваш. Відповідаємо протягом 48 годин і видаляємо акаунт не пізніше ніж за 30 днів.",
    mailButton: "Написати листа",
    mailSubject: "Видалити мій акаунт Sweezy",
    mailBody: "Прошу видалити мій акаунт Sweezy і його дані. Пишу з електронної адреси цього акаунта.",
    goneTitle: "3. Що буде видалено",
    gone: [
      "Ім’я, електронна адреса, профіль і вхід через Apple або Google",
      "Чати з фото й голосовими повідомленнями, також у співрозмовника",
      "Оголошення, події, відгуки й завантажені вами фото",
      "Сторінка бізнесу з послугами, записами, клієнтами й документами",
      "Збережені вакансії, стан підписки, номер пристрою для сповіщень і статистика, пов’язана з акаунтом",
    ],
    staysTitle: "4. Що залишиться",
    stays: [
      "Записи й заявки, які ви надіслали бізнесу, залишаються в нього разом з іменем і контактом, які ви вказали. Попросіть бізнес їх видалити.",
      "Місця, які ви запропонували, а ми схвалили, залишаться на карті без вашого імені.",
      "Записи модерації можуть залишитися без зв’язку з вашим акаунтом.",
      "Якщо ви користувалися безкоштовним просуванням або безкоштовними днями бізнес-плану, ми до 24 місяців зберігаємо закодовані позначки телефону, номера компанії, адреси та номера в магазині застосунків. Вони лише не дають отримати пробний період удруге.",
      "Технічні резервні копії можуть недовго містити дані, доки їх не замінять нові.",
    ],
    subTitle: "5. Підписки",
    subText: "Видалення акаунта не скасовує підписку. Скасуйте її в налаштуваннях магазину, де ви її купили.",
    partTitle: "6. Видалити лише частину даних",
    partText: "Акаунт можна залишити. В «Управлінні даними» можна видалити дані з телефону: CV, листи, записи й дедлайни. Свої оголошення, а також надіслані фото й голосові можна видаляти по одному в застосунку. Щодо решти напишіть нам.",
    more: "Докладніше про ваші дані:",
    policy: "Політика конфіденційності",
  },
  de: {
    label: "Rechtliches",
    title: "Konto löschen",
    updated: "Zuletzt aktualisiert: 29. Dezember 2026",
    intro: "Sie können Ihr Sweezy-Konto und die zugehörigen Daten jederzeit kostenlos löschen. Diese Seite gilt für die Sweezy-App auf allen Handys.",
    appTitle: "1. In der App",
    appIntro: "Das ist der schnellste Weg. Das Konto wird sofort gelöscht.",
    appSteps: ["Öffnen Sie in Sweezy die Einstellungen.", "Wählen Sie «Datenverwaltung».", "Tippen Sie auf «Konto löschen» und bestätigen Sie."],
    mailTitle: "2. Ohne die App",
    mailText: "Schreiben Sie uns von der E-Mail-Adresse Ihres Kontos. Wir können Sie bitten zu bestätigen, dass das Konto Ihnen gehört. Wir antworten innerhalb von 48 Stunden und löschen das Konto spätestens nach 30 Tagen.",
    mailButton: "E-Mail schreiben",
    mailSubject: "Mein Sweezy-Konto löschen",
    mailBody: "Bitte löschen Sie mein Sweezy-Konto und die zugehörigen Daten. Ich schreibe von der E-Mail-Adresse dieses Kontos.",
    goneTitle: "3. Was gelöscht wird",
    gone: [
      "Name, E-Mail-Adresse, Profil und die Anmeldung mit Apple oder Google",
      "Chats mit Fotos und Sprachnachrichten, auch bei der anderen Person",
      "Inserate, Events, Bewertungen und die Fotos, die Sie hochgeladen haben",
      "Ihre Betriebsseite mit Leistungen, Terminen, Kunden und Dokumenten",
      "Gemerkte Stellen, Abo-Status, die Gerätenummer für Mitteilungen und die Nutzungsstatistik zu Ihrem Konto",
    ],
    staysTitle: "4. Was bleibt",
    stays: [
      "Buchungen und Anfragen an einen Betrieb bleiben bei diesem Betrieb, mit dem Namen und Kontakt, den Sie angegeben haben. Bitten Sie den Betrieb, sie zu löschen.",
      "Orte, die Sie vorgeschlagen und wir freigegeben haben, bleiben ohne Ihren Namen auf der Karte.",
      "Einträge der Moderation können ohne Verbindung zu Ihrem Konto bleiben.",
      "Wenn Sie eine kostenlose Hervorhebung oder die kostenlosen Tage eines Business-Plans genutzt haben, bewahren wir verschlüsselte Merkmale von Handy, Firmennummer, Adresse und Store-Nummer bis zu 24 Monate auf. Sie verhindern nur eine zweite Gratisphase.",
      "Technische Sicherungen können die Daten noch kurze Zeit enthalten, bis sie ersetzt werden.",
    ],
    subTitle: "5. Abos",
    subText: "Das Löschen des Kontos kündigt kein Abo. Kündigen Sie es in den Einstellungen des Stores, in dem Sie es gekauft haben.",
    partTitle: "6. Nur einen Teil der Daten löschen",
    partText: "Sie können Ihr Konto behalten. In der «Datenverwaltung» löschen Sie die Daten auf dem Handy: Lebenslauf, Briefe, Termine und Fristen. Ihre Inserate sowie gesendete Fotos und Sprachnachrichten können Sie in der App einzeln löschen. Für alles andere schreiben Sie uns.",
    more: "Mehr zu Ihren Daten:",
    policy: "Datenschutzrichtlinie",
  },
} as const;

export default function DeleteAccountPage() {
  const { locale } = useLocale();
  const c = COPY[locale];
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(c.mailSubject)}&body=${encodeURIComponent(c.mailBody)}`;

  return (
    <LegalPageShell document="delete-account" label={c.label} title={c.title} lastUpdated={c.updated}>
      <section><p>{c.intro}</p></section>
      <section>
        <h2>{c.appTitle}</h2>
        <p>{c.appIntro}</p>
        <ul>{c.appSteps.map((step) => <li key={step}>{step}</li>)}</ul>
      </section>
      <section>
        <h2>{c.mailTitle}</h2>
        <p>{c.mailText}</p>
        <div><p><strong>{EMAIL}</strong> <a href={mail}>{c.mailButton}</a></p></div>
      </section>
      <section><h2>{c.goneTitle}</h2><ul>{c.gone.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section><h2>{c.staysTitle}</h2><ul>{c.stays.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section><h2>{c.subTitle}</h2><p>{c.subText}</p></section>
      <section>
        <h2>{c.partTitle}</h2>
        <p>{c.partText}</p>
        <p>{c.more} <Link href="/privacy">{c.policy}</Link></p>
      </section>
    </LegalPageShell>
  );
}
