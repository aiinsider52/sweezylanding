/**
 * German letter templates for /tools/letters. Texts are built in the browser; nothing is sent anywhere.
 * Legal notes (checked 17.12.2026): DE §§ 568, 573c, 622, 623 BGB, § 84 SGG; CH Art. 266c, 266m, 335c OR,
 * Art. 52 ATSG; AT § 29 MRG, § 20 AngG, §§ 7, 9 VwGVG.
 */

import type { CountryCode } from "./config";

export type TemplateId = "job" | "lease" | "contract" | "objection";
export type ContractKind = "mobile" | "internet" | "fitness" | "other";

export type LetterTemplate = {
  id: TemplateId;
  slug: string;
  /** Short Ukrainian label for the picker. */
  label: string;
  /** German name of the letter. */
  german: string;
  title: string;
  description: string;
  intro: string;
  tips: Record<CountryCode, string[]>;
};

export const LETTER_TEMPLATES: LetterTemplate[] = [
  {
    id: "job",
    slug: "kuendigung-arbeit",
    label: "Звільнення з роботи",
    german: "Kündigung Arbeitsvertrag",
    title: "Лист про звільнення німецькою (Kündigung Arbeitsvertrag)",
    description: "Згенеруйте лист про звільнення німецькою для Швейцарії, Німеччини чи Австрії: заповніть поля, скопіюйте текст або роздрукуйте PDF.",
    intro: "Заява про звільнення за власним бажанням: роботодавцю, з датою завершення або «на найближчу можливу дату», з проханням підтвердити отримання й видати Arbeitszeugnis.",
    tips: {
      DE: [
        "Звільнення дійсне лише на папері з власноручним підписом (§ 623 BGB). Email, SMS чи фото листа не мають сили.",
        "Строк за законом для працівника — 4 тижні до 15-го числа або до кінця місяця (§ 622 BGB), якщо договір або тарифна угода не передбачають іншого.",
      ],
      CH: [
        "Якщо в договорі немає іншого строку: 1 місяць у перший рік роботи, 2 місяці з 2-го по 9-й рік, далі 3 місяці — завжди до кінця місяця (Art. 335c OR). На випробувальному строку — 7 днів.",
        "Надішліть лист рекомендованим (Einschreiben) або передайте особисто й попросіть підпис про отримання.",
      ],
      AT: [
        "Строк — за договором і колективною угодою (Kollektivvertrag). Якщо нічого не домовлено, працівник зазвичай попереджає за 1 місяць до кінця місяця (§ 20 AngG).",
        "У документах в Австрії кажуть Dienstverhältnis і Dienstzeugnis — шаблон це враховує.",
      ],
    },
  },
  {
    id: "lease",
    slug: "kuendigung-wohnung",
    label: "Розірвання оренди",
    german: "Kündigung Mietvertrag",
    title: "Розірвання договору оренди німецькою (Kündigung Mietvertrag)",
    description: "Лист орендодавцю про розірвання оренди квартири німецькою: Швейцарія, Німеччина, Австрія. Повернення застави, дата передачі квартири, друк у PDF.",
    intro: "Розірвання договору оренди з боку орендаря: дата виїзду або найближча можлива дата, прохання про огляд квартири й повернення застави (Kaution).",
    tips: {
      DE: [
        "Потрібна письмова форма з підписом усіх орендарів, зазначених у договорі (§ 568 BGB).",
        "Строк для орендаря — 3 місяці. Лист має дійти до орендодавця не пізніше 3-го робочого дня місяця (§ 573c BGB).",
      ],
      CH: [
        "Орендар може розірвати договір листом із власноручним підписом. Якщо це сімейне житло, підписують обоє з подружжя (Art. 266m OR).",
        "Для квартир строк — 3 місяці до дати, встановленої договором або місцевим звичаєм (Art. 266c OR). Надсилайте рекомендованим (Einschreiben).",
      ],
      AT: [
        "Орендар розриває договір письмово. Строки й дати — у договорі.",
        "Строковий договір орендар може розірвати після першого року з попередженням за 3 місяці до кінця місяця (§ 29 MRG).",
      ],
    },
  },
  {
    id: "contract",
    slug: "kuendigung-vertrag",
    label: "Відмова від договору",
    german: "Kündigung Vertrag",
    title: "Розірвання договору німецькою: мобільний, інтернет, фітнес",
    description: "Лист про розірвання договору на мобільний зв'язок, інтернет чи фітнес німецькою. Відкликання дозволу на списання, заборона повторних дзвінків.",
    intro: "Розірвання договору з провайдером мобільного зв'язку, інтернету чи фітнес-клубом на найближчу можливу дату, з відкликанням дозволу на списання коштів.",
    tips: {
      DE: [
        "Для договорів, укладених з 1 березня 2022 року, після мінімального строку розірвати можна щомісяця з попередженням за 1 місяць.",
        "Якщо договір укладали онлайн, на сайті компанії має бути кнопка «Verträge hier kündigen».",
      ],
      CH: [
        "Строк і форма розірвання — в умовах договору (AGB). Надсилайте рекомендованим і зберігайте квитанцію.",
      ],
      AT: [
        "Строк розірвання — в умовах договору. Попросіть письмове підтвердження й перевірте останній рахунок.",
      ],
    },
  },
  {
    id: "objection",
    slug: "widerspruch",
    label: "Заперечення на рішення",
    german: "Widerspruch / Einsprache / Beschwerde",
    title: "Widerspruch німецькою: заперечення на рішення Jobcenter, Sozialamt, Krankenkasse",
    description: "Лист-заперечення на рішення установи німецькою: Widerspruch (Німеччина), Einsprache (Швейцарія), Beschwerde (Австрія). Строки й форма.",
    intro: "Заперечення на офіційне рішення (Bescheid, Verfügung) — наприклад, Jobcenter, соціальної служби чи медичної каси. Назва й строк залежать від країни.",
    tips: {
      DE: [
        "Строк — 1 місяць з дня отримання рішення. Якщо в рішенні немає правильної інструкції щодо оскарження (Rechtsbehelfsbelehrung) — 1 рік (§§ 84, 66 SGG).",
        "Обґрунтування можна надіслати пізніше — головне подати Widerspruch вчасно.",
      ],
      CH: [
        "Назва засобу і строк — у розділі Rechtsmittelbelehrung рішення. Для соціального страхування це зазвичай Einsprache протягом 30 днів (Art. 52 ATSG).",
        "Потрібні вимога й коротке обґрунтування — допишіть його в поле «Причина».",
      ],
      AT: [
        "Скаргу (Beschwerde) на рішення органу зазвичай подають протягом 4 тижнів до органу, який видав рішення (§ 7 VwGVG).",
        "Скарга має містити обґрунтування і вимогу (§ 9 VwGVG) — допишіть причину.",
      ],
    },
  },
];

export function getTemplate(idOrSlug: string) {
  return LETTER_TEMPLATES.find((template) => template.id === idOrSlug || template.slug === idOrSlug);
}

export type LetterInput = {
  template: TemplateId;
  country: CountryCode;
  senderName: string;
  senderStreet: string;
  senderCity: string;
  recipientName: string;
  recipientStreet: string;
  recipientCity: string;
  place: string;
  /** YYYY-MM-DD */
  date: string;
  registered: boolean;
  endMode: "next" | "date";
  endDate: string;
  // job
  employeeNumber: string;
  requestReference: boolean;
  vacation: boolean;
  // lease
  propertyAddress: string;
  contractDate: string;
  handover: boolean;
  depositIban: string;
  coSigner: string;
  // contract
  contractKind: ContractKind;
  customerNumber: string;
  phoneNumber: string;
  revokeDebit: boolean;
  noRetention: boolean;
  // objection
  decisionDate: string;
  fileNumber: string;
  decisionSubject: string;
  reason: string;
  fileAccess: boolean;
};

export function emptyInput(template: TemplateId = "job", country: CountryCode = "CH", today = ""): LetterInput {
  return {
    template,
    country,
    senderName: "",
    senderStreet: "",
    senderCity: "",
    recipientName: "",
    recipientStreet: "",
    recipientCity: "",
    place: "",
    date: today,
    registered: true,
    endMode: "next",
    endDate: "",
    employeeNumber: "",
    requestReference: true,
    vacation: false,
    propertyAddress: "",
    contractDate: "",
    handover: true,
    depositIban: "",
    coSigner: "",
    contractKind: "mobile",
    customerNumber: "",
    phoneNumber: "",
    revokeDebit: true,
    noRetention: true,
    decisionDate: "",
    fileNumber: "",
    decisionSubject: "",
    reason: "",
    fileAccess: false,
  };
}

export type Letter = {
  sender: string[];
  registered?: string;
  recipient: string[];
  placeDate: string;
  subject: string[];
  salutation: string;
  paragraphs: string[];
  closing: string;
  signatures: string[];
};

const MONTHS_DE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];

export function formatGermanDate(iso: string, country: CountryCode) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return "";
  const month = Number(match[2]) - 1;
  const name = country === "AT" && month === 0 ? "Jänner" : MONTHS_DE[month];
  return `${Number(match[3])}. ${name} ${match[1]}`;
}

const filled = (value: string, placeholder: string) => (value.trim() ? value.trim() : `[${placeholder}]`);

const CONTRACT_SUBJECTS: Record<CountryCode, Record<ContractKind, string>> = {
  DE: { mobile: "Kündigung meines Mobilfunkvertrags", internet: "Kündigung meines Internetvertrags", fitness: "Kündigung meiner Mitgliedschaft im Fitnessstudio", other: "Kündigung meines Vertrags" },
  CH: { mobile: "Kündigung meines Mobilfunkabonnements", internet: "Kündigung meines Internetabonnements", fitness: "Kündigung meines Fitness-Abonnements", other: "Kündigung meines Vertrags" },
  AT: { mobile: "Kündigung meines Handyvertrags", internet: "Kündigung meines Internetvertrags", fitness: "Kündigung meiner Mitgliedschaft im Fitnessstudio", other: "Kündigung meines Vertrags" },
};

export const CONTRACT_LABELS: Record<ContractKind, string> = {
  mobile: "Мобільний зв'язок",
  internet: "Інтернет",
  fitness: "Фітнес-клуб",
  other: "Інший договір",
};

export function buildLetter(input: LetterInput): Letter {
  const { country } = input;
  const ch = country === "CH";
  const at = country === "AT";
  const endDate = input.endMode === "date" && input.endDate ? formatGermanDate(input.endDate, country) : "";

  const sender = [filled(input.senderName, "Vor- und Nachname"), filled(input.senderStreet, "Strasse und Nr."), filled(input.senderCity, "PLZ Ort")];
  const recipient = [filled(input.recipientName, "Empfänger"), filled(input.recipientStreet, "Strasse und Nr."), filled(input.recipientCity, "PLZ Ort")];
  const placeDate = `${filled(input.place, "Ort")}, ${input.date ? formatGermanDate(input.date, country) : "[Datum]"}`;
  const salutation = "Sehr geehrte Damen und Herren";
  const closing = ch ? "Freundliche Grüsse" : "Mit freundlichen Grüßen";
  const signatures = [filled(input.senderName, "Vor- und Nachname")];
  const paragraphs: string[] = [];
  let subject: string[] = [];

  if (input.template === "job") {
    subject = [ch ? "Kündigung des Arbeitsverhältnisses" : at ? "Kündigung meines Dienstverhältnisses" : "Kündigung meines Arbeitsverhältnisses"];
    if (input.employeeNumber.trim()) subject.push(`Personalnummer: ${input.employeeNumber.trim()}`);
    if (ch) {
      paragraphs.push(`hiermit kündige ich das Arbeitsverhältnis unter Einhaltung der vertraglichen bzw. gesetzlichen Kündigungsfrist ${endDate ? `per ${endDate}` : "auf den nächstmöglichen Termin"}.`);
    } else if (at) {
      paragraphs.push(`hiermit kündige ich mein Dienstverhältnis unter Einhaltung der Kündigungsfrist zum ${endDate || "nächstmöglichen Termin"}.`);
    } else {
      paragraphs.push(`hiermit kündige ich das mit Ihnen bestehende Arbeitsverhältnis ordentlich und fristgerecht zum ${endDate || "nächstmöglichen Zeitpunkt"}.`);
    }
    paragraphs.push("Bitte bestätigen Sie mir den Erhalt dieser Kündigung und das Datum der Beendigung schriftlich.");
    if (input.vacation) {
      paragraphs.push(ch ? "Bitte teilen Sie mir mit, wie mein verbleibendes Ferienguthaben ausgeglichen wird." : at ? "Bitte teilen Sie mir mit, wie mein offener Urlaubsanspruch abgegolten wird." : "Bitte teilen Sie mir mit, wie mein verbleibender Urlaubsanspruch abgegolten wird.");
    }
    if (input.requestReference) {
      paragraphs.push(ch ? "Zudem bitte ich Sie, mir ein Arbeitszeugnis auszustellen." : at ? "Zudem ersuche ich Sie um Ausstellung eines Dienstzeugnisses." : "Zudem bitte ich Sie um die Ausstellung eines qualifizierten Arbeitszeugnisses.");
    }
  }

  if (input.template === "lease") {
    const property = input.propertyAddress.trim() || [input.senderStreet.trim(), input.senderCity.trim()].filter(Boolean).join(", ") || "[Adresse der Wohnung]";
    subject = [`Kündigung des Mietvertrags für die Wohnung ${property}`];
    if (input.contractDate) subject.push(`Mietvertrag vom ${formatGermanDate(input.contractDate, country)}`);
    if (ch) {
      paragraphs.push(`hiermit kündige ich den Mietvertrag für die oben genannte Wohnung unter Einhaltung der gesetzlichen bzw. vertraglichen Kündigungsfrist ${endDate ? `per ${endDate}` : "auf den nächstmöglichen Kündigungstermin"}.`);
    } else if (at) {
      paragraphs.push(`hiermit kündige ich den Mietvertrag über die oben genannte Wohnung unter Einhaltung der vereinbarten bzw. gesetzlichen Kündigungsfrist zum ${endDate || "nächstmöglichen Termin"}.`);
    } else {
      paragraphs.push(`hiermit kündige ich das Mietverhältnis über die oben genannte Wohnung fristgerecht zum ${endDate || "nächstmöglichen Zeitpunkt"}.`);
    }
    paragraphs.push("Bitte bestätigen Sie mir den Erhalt dieser Kündigung und das Ende des Mietverhältnisses schriftlich.");
    if (input.handover) {
      paragraphs.push(ch ? "Für die Wohnungsabgabe bitte ich Sie um einen Terminvorschlag." : at ? "Für die Übergabe der Wohnung ersuche ich um einen Terminvorschlag." : "Für die Wohnungsübergabe bitte ich Sie um einen Terminvorschlag.");
    }
    const iban = input.depositIban.trim();
    if (ch) {
      paragraphs.push(`Bitte geben Sie die Mietkaution nach der Wohnungsabgabe frei${iban ? ` und veranlassen Sie die Auszahlung auf folgendes Konto: IBAN ${iban}` : ""}.`);
    } else if (iban) {
      paragraphs.push(`${at ? "Die Kaution ersuche ich nach Rückgabe der Wohnung" : "Die Mietkaution bitte ich nach Abrechnung"} auf folgendes Konto zu überweisen: IBAN ${iban}.`);
    } else {
      paragraphs.push(at ? "Bitte teilen Sie mir mit, wann die Kaution zurückgezahlt wird." : "Bitte teilen Sie mir mit, wann die Mietkaution abgerechnet und zurückgezahlt wird.");
    }
    if (input.coSigner.trim()) signatures.push(input.coSigner.trim());
  }

  if (input.template === "contract") {
    subject = [CONTRACT_SUBJECTS[country][input.contractKind]];
    if (input.customerNumber.trim()) subject.push(`Kunden-/Vertragsnummer: ${input.customerNumber.trim()}`);
    if (input.contractKind === "mobile" && input.phoneNumber.trim()) subject.push(`Rufnummer: ${input.phoneNumber.trim()}`);
    const thing = ch && input.contractKind !== "other" ? "das oben genannte Abonnement" : input.contractKind === "fitness" ? "die oben genannte Mitgliedschaft" : "den oben genannten Vertrag";
    if (ch) paragraphs.push(`hiermit kündige ich ${thing} auf den nächstmöglichen Termin.`);
    else if (at) paragraphs.push(`hiermit kündige ich ${thing} unter Einhaltung der Kündigungsfrist zum nächstmöglichen Termin.`);
    else paragraphs.push(`hiermit kündige ich ${thing} fristgerecht zum nächstmöglichen Zeitpunkt.`);
    paragraphs.push("Bitte bestätigen Sie mir die Kündigung und das Vertragsende schriftlich.");
    if (input.revokeDebit) {
      paragraphs.push(ch ? "Die Belastungsermächtigung (LSV) widerrufe ich auf das Vertragsende." : "Das erteilte SEPA-Lastschriftmandat widerrufe ich mit Wirkung zum Vertragsende.");
    }
    if (input.noRetention) paragraphs.push("Einer Kontaktaufnahme zu Werbe- oder Rückgewinnungszwecken widerspreche ich.");
  }

  if (input.template === "objection") {
    const decided = input.decisionDate ? formatGermanDate(input.decisionDate, country) : "[Datum des Bescheids]";
    const topic = input.decisionSubject.trim();
    if (ch) {
      subject = [`Einsprache gegen die Verfügung vom ${decided}`];
      if (input.fileNumber.trim()) subject.push(`Dossier-Nr.: ${input.fileNumber.trim()}`);
      paragraphs.push(`hiermit erhebe ich gegen Ihre Verfügung vom ${decided}${topic ? ` (${topic})` : ""} fristgerecht Einsprache.`);
      paragraphs.push("Ich beantrage, die Verfügung aufzuheben und neu zu entscheiden.");
    } else if (at) {
      subject = [`Beschwerde gegen den Bescheid vom ${decided}`];
      if (input.fileNumber.trim()) subject.push(`Geschäftszahl: ${input.fileNumber.trim()}`);
      paragraphs.push(`hiermit erhebe ich gegen Ihren Bescheid vom ${decided}${topic ? ` (${topic})` : ""} fristgerecht Beschwerde.`);
      paragraphs.push("Ich beantrage, den Bescheid aufzuheben bzw. zu meinen Gunsten abzuändern.");
    } else {
      subject = [`Widerspruch gegen den Bescheid vom ${decided}`];
      if (input.fileNumber.trim()) subject.push(`Aktenzeichen / BG-Nummer: ${input.fileNumber.trim()}`);
      paragraphs.push(`hiermit lege ich gegen Ihren Bescheid vom ${decided}${topic ? ` (${topic})` : ""} fristgerecht Widerspruch ein.`);
      paragraphs.push("Ich beantrage, den Bescheid aufzuheben bzw. zu meinen Gunsten abzuändern.");
    }
    const reason = input.reason.trim();
    if (reason) paragraphs.push(`Begründung: ${reason}`);
    else if (!ch && !at) paragraphs.push("Die Begründung reiche ich nach.");
    else paragraphs.push("Begründung: [Begründung ergänzen]");
    if (input.fileAccess) paragraphs.push(ch || at ? "Zudem ersuche ich um Einsicht in die Akten." : "Zugleich beantrage ich Akteneinsicht.");
    paragraphs.push("Bitte bestätigen Sie mir den Eingang dieses Schreibens.");
  }

  return {
    sender,
    registered: input.registered ? (at ? "Eingeschrieben" : "Einschreiben") : undefined,
    recipient,
    placeDate,
    subject,
    salutation,
    paragraphs,
    closing,
    signatures,
  };
}

export function letterToText(letter: Letter) {
  const blocks = [
    letter.sender.join("\n"),
    [letter.registered, ...letter.recipient].filter(Boolean).join("\n"),
    letter.placeDate,
    letter.subject.join("\n"),
    `${letter.salutation},`,
    ...letter.paragraphs,
    letter.closing,
    letter.signatures.join("\n"),
  ];
  return blocks.join("\n\n");
}

export function getLetterRoutes() {
  return ["/uk/tools/letters", ...LETTER_TEMPLATES.map((template) => `/uk/tools/letters/${template.slug}`)];
}
