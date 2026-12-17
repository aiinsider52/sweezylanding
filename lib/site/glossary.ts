/**
 * German administrative terms with Ukrainian explanations for the «Німецькі слова» block.
 * Matching is literal and case-sensitive (German nouns are capitalised), on word boundaries.
 */
export type Term = {
  de: string;
  uk: string;
  /** Extra spellings found in texts (plural, compounds). */
  forms?: string[];
  /** Limit to countries where the term is used; omit for all of DACH. */
  countries?: Array<"CH" | "DE" | "AT">;
};

export const GLOSSARY: Term[] = [
  // Registration and residence
  { de: "Anmeldung", uk: "реєстрація за місцем проживання" },
  { de: "Abmeldung", uk: "зняття з реєстрації при виїзді" },
  { de: "Gemeinde", uk: "громада, муніципалітет", forms: ["Gemeindeverwaltung"] },
  { de: "Einwohnerkontrolle", uk: "відділ реєстрації мешканців у громаді", countries: ["CH"] },
  { de: "Einwohnermeldeamt", uk: "відділ реєстрації мешканців", countries: ["DE"] },
  { de: "Bürgeramt", uk: "бюро громадян: реєстрація, документи", countries: ["DE"] },
  { de: "Meldebestätigung", uk: "довідка про реєстрацію адреси", countries: ["DE"] },
  { de: "Wohnungsgeberbestätigung", uk: "підтвердження від орендодавця для реєстрації", countries: ["DE"] },
  { de: "Meldezettel", uk: "реєстраційний листок, підтвердження адреси", countries: ["AT"] },
  { de: "Migrationsamt", uk: "кантональна міграційна служба", countries: ["CH"] },
  { de: "Ausländerbehörde", uk: "відомство у справах іноземців", countries: ["DE"] },
  { de: "Aufenthaltstitel", uk: "дозвіл на перебування", countries: ["DE"] },
  { de: "Aufenthaltsbewilligung", uk: "дозвіл на перебування", countries: ["CH"] },
  { de: "Fiktionsbescheinigung", uk: "тимчасове підтвердження права на перебування", countries: ["DE"] },
  { de: "Ausweis S", uk: "дозвіл S — статус тимчасового захисту", countries: ["CH"] },
  { de: "Schutzstatus", uk: "статус захисту" },
  { de: "Reisepass", uk: "закордонний паспорт" },
  { de: "Apostille", uk: "апостиль — засвідчення документа для іншої країни" },
  { de: "Beglaubigung", uk: "нотаріальне чи офіційне засвідчення", forms: ["beglaubigte"] },
  { de: "Termin", uk: "запис на прийом" },
  { de: "Antrag", uk: "заява, клопотання" },
  { de: "Formular", uk: "бланк, форма" },
  { de: "Bescheid", uk: "офіційне рішення установи" },
  { de: "Widerspruch", uk: "заперечення на рішення установи" },
  { de: "Frist", uk: "строк" },
  { de: "Einschreiben", uk: "рекомендований лист із підтвердженням" },

  // Social security, money, tax
  { de: "AHV", uk: "державне пенсійне страхування, номер соцстрахування", countries: ["CH"] },
  { de: "Sozialversicherung", uk: "соціальне страхування" },
  { de: "Sozialhilfe", uk: "соціальна допомога" },
  { de: "Sozialamt", uk: "соціальна служба" },
  { de: "Jobcenter", uk: "центр зайнятості для отримувачів допомоги", countries: ["DE"] },
  { de: "Bürgergeld", uk: "базова допомога для працездатних", countries: ["DE"] },
  { de: "Grundsicherung", uk: "базове соціальне забезпечення", countries: ["DE"] },
  { de: "Grundversorgung", uk: "базове забезпечення для осіб під захистом", countries: ["AT"] },
  { de: "AMS", uk: "служба зайнятості Австрії", countries: ["AT"] },
  { de: "RAV", uk: "регіональний центр зайнятості", countries: ["CH"] },
  { de: "Arbeitslosenkasse", uk: "каса страхування на випадок безробіття", countries: ["CH"] },
  { de: "Kindergeld", uk: "допомога на дитину", countries: ["DE"] },
  { de: "Kinderzulage", uk: "доплата на дитину від роботодавця", countries: ["CH"] },
  { de: "Familienzulage", uk: "сімейна доплата", forms: ["Familienzulagen"], countries: ["CH"] },
  { de: "Elterngeld", uk: "допомога батькам по догляду за дитиною", countries: ["DE"] },
  { de: "Steuererklärung", uk: "податкова декларація" },
  { de: "Quellensteuer", uk: "податок, що утримується із зарплати", countries: ["CH"] },
  { de: "Steuer-ID", uk: "податковий ідентифікаційний номер", countries: ["DE"] },
  { de: "Lohnausweis", uk: "річна довідка про зарплату", countries: ["CH"] },
  { de: "Lohnabrechnung", uk: "розрахунковий листок із зарплати" },
  { de: "Freibetrag", uk: "сума, що не враховується (не оподатковується)" },
  { de: "Pensionskasse", uk: "пенсійна каса роботодавця (2-й стовп)", countries: ["CH"] },
  { de: "Säule 3a", uk: "добровільні пенсійні заощадження з податковою пільгою", countries: ["CH"] },
  { de: "Betreibung", uk: "примусове стягнення боргу", countries: ["CH"] },
  { de: "Betreibungsregisterauszug", uk: "виписка з реєстру боргових стягнень", countries: ["CH"] },
  { de: "SCHUFA", uk: "кредитна історія", countries: ["DE"] },
  { de: "Mahnung", uk: "нагадування про борг" },
  { de: "Girokonto", uk: "поточний банківський рахунок" },
  { de: "Privatkonto", uk: "приватний рахунок", countries: ["CH"] },
  { de: "Überweisung", uk: "банківський переказ; також направлення до лікаря" },
  { de: "Prämienverbilligung", uk: "субсидія на внески за медстрахування", countries: ["CH"] },
  { de: "Serafe", uk: "збір за радіо й телебачення", countries: ["CH"] },
  { de: "Rundfunkbeitrag", uk: "збір за радіо й телебачення", countries: ["DE"] },

  // Health and insurance
  { de: "Krankenkasse", uk: "лікарняна каса, медична страховка" },
  { de: "Krankenversicherung", uk: "медичне страхування" },
  { de: "Grundversicherung", uk: "базове обов'язкове медстрахування", countries: ["CH"] },
  { de: "Zusatzversicherung", uk: "додаткове страхування" },
  { de: "Franchise", uk: "франшиза: сума, яку платите самі за рік", countries: ["CH"] },
  { de: "Selbstbehalt", uk: "частка участі у витратах" },
  { de: "Prämie", uk: "страховий внесок", forms: ["Prämien"] },
  { de: "Haftpflichtversicherung", uk: "страхування цивільної відповідальності" },
  { de: "Hausratversicherung", uk: "страхування домашнього майна" },
  { de: "Unfallversicherung", uk: "страхування від нещасних випадків" },
  { de: "Hausarzt", uk: "сімейний лікар", forms: ["Hausärztin"] },
  { de: "Hausarztmodell", uk: "модель полісу через сімейного лікаря", countries: ["CH"] },
  { de: "Telmed", uk: "модель полісу: спершу телефонна консультація", countries: ["CH"] },
  { de: "Notfall", uk: "невідкладний випадок", forms: ["Notfallstation", "Notaufnahme"] },
  { de: "Apotheke", uk: "аптека" },
  { de: "Rezept", uk: "рецепт" },
  { de: "e-card", uk: "картка медичного страхування", countries: ["AT"] },

  // Housing
  { de: "Mietvertrag", uk: "договір оренди" },
  { de: "Kündigung", uk: "розірвання договору, звільнення" },
  { de: "Kündigungsfrist", uk: "строк попередження про розірвання" },
  { de: "Mietkaution", uk: "застава за житло" },
  { de: "Kaution", uk: "застава, депозит" },
  { de: "Nebenkosten", uk: "комунальні та додаткові витрати" },
  { de: "Kaltmiete", uk: "орендна плата без комунальних", countries: ["DE"] },
  { de: "Warmmiete", uk: "орендна плата з опаленням і комунальними", countries: ["DE"] },
  { de: "Untermiete", uk: "суборенда" },
  { de: "Wohnungsbesichtigung", uk: "перегляд квартири", forms: ["Besichtigung"] },
  { de: "WG", uk: "спільна квартира з кількома мешканцями" },
  { de: "Hausordnung", uk: "правила будинку" },

  // Work
  { de: "Arbeitsvertrag", uk: "трудовий договір" },
  { de: "Probezeit", uk: "випробувальний строк" },
  { de: "Arbeitsbewilligung", uk: "дозвіл на роботу", countries: ["CH"] },
  { de: "Arbeitserlaubnis", uk: "дозвіл на роботу" },
  { de: "Lebenslauf", uk: "резюме" },
  { de: "Bewerbung", uk: "заявка на вакансію" },
  { de: "Minijob", uk: "робота з низьким доходом без повних внесків", countries: ["DE"] },
  { de: "Lehre", uk: "професійне навчання на підприємстві", countries: ["CH", "AT"] },
  { de: "Ausbildung", uk: "професійна освіта" },

  // Family and education
  { de: "Kita", uk: "ясла, дитячий садок для малюків" },
  { de: "Kindergarten", uk: "дитячий садок" },
  { de: "Schulamt", uk: "шкільне управління" },
  { de: "Gymnasium", uk: "гімназія" },
  { de: "Integrationskurs", uk: "інтеграційний курс", countries: ["DE"] },
  { de: "Sprachkurs", uk: "мовний курс" },

  // Transport
  { de: "Halbtax", uk: "абонемент на половинну вартість проїзду", countries: ["CH"] },
  { de: "Deutschlandticket", uk: "місячний проїзний на регіональний транспорт", countries: ["DE"] },
  { de: "Klimaticket", uk: "річний проїзний на весь транспорт", countries: ["AT"] },
  { de: "Führerschein", uk: "посвідчення водія", forms: ["Führerausweis"] },
  { de: "Strassenverkehrsamt", uk: "дорожня служба, реєстрація авто й прав", countries: ["CH"] },
];

export type FoundTerm = Term & { anchor: string };

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function termAnchor(term: string) {
  return `w-${term
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;
}

/** Unicode-aware whole-word pattern for a term and its forms. */
export function termPattern(term: Term) {
  const variants = [term.de, ...(term.forms ?? [])].sort((a, b) => b.length - a.length).map(escapeRegExp);
  return new RegExp(`(?<![\\p{L}\\p{N}])(${variants.join("|")})(?![\\p{L}\\p{N}])`, "u");
}

/** Terms that occur in the text, in order of first appearance. */
export function findTerms(text: string, country: "CH" | "DE" | "AT", limit = 10): FoundTerm[] {
  const hits: Array<{ index: number; term: Term }> = [];
  for (const term of GLOSSARY) {
    if (term.countries && !term.countries.includes(country)) continue;
    const match = termPattern(term).exec(text);
    if (match) hits.push({ index: match.index, term });
  }
  return hits
    .sort((a, b) => a.index - b.index)
    .slice(0, limit)
    .map(({ term }) => ({ ...term, anchor: termAnchor(term.de) }));
}
