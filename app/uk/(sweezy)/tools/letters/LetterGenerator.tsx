"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Copy, Printer, Check } from "@phosphor-icons/react";
import {
  CONTRACT_LABELS,
  LETTER_TEMPLATES,
  buildLetter,
  emptyInput,
  getTemplate,
  letterToText,
  type ContractKind,
  type Letter,
  type LetterInput,
  type TemplateId,
} from "../../../../../lib/site/letters";
import type { CountryCode } from "../../../../../lib/site/config";
import styles from "./letters.module.css";

const COUNTRY_OPTIONS: { code: CountryCode; label: string }[] = [
  { code: "CH", label: "Швейцарія" },
  { code: "DE", label: "Німеччина" },
  { code: "AT", label: "Австрія" },
];

const PRINT_CSS = `
@page { size: A4; margin: 18mm 20mm 18mm 25mm; }
@media print {
  html, body { background: #fff !important; }
  body *:not(:has([data-letter-print])):not([data-letter-print]):not([data-letter-print] *) { display: none !important; }
  *:has([data-letter-print]) { display: block !important; position: static !important; margin: 0 !important; padding: 0 !important; border: 0 !important; min-height: 0 !important; background: #fff !important; }
  [data-letter-print] { display: block !important; }
}
`;

function localToday() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      {children}
      {hint ? <span className={styles.hint}>{hint}</span> : null}
    </label>
  );
}

function Toggle({ checked, onChange, children }: { checked: boolean; onChange: (value: boolean) => void; children: ReactNode }) {
  return (
    <label className={styles.toggle}>
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

export function LetterSheet({ letter, print = false }: { letter: Letter; print?: boolean }) {
  return (
    <article className={`${styles.sheet} ${print ? styles.sheetPrint : ""}`} lang="de" aria-label="Попередній перегляд листа">
      <div className={styles.senderBlock}>
        {letter.sender.map((line, index) => <div key={index}>{line}</div>)}
      </div>
      <div className={styles.recipientBlock}>
        {letter.registered ? <div className={styles.registered}>{letter.registered}</div> : null}
        {letter.recipient.map((line, index) => <div key={index}>{line}</div>)}
      </div>
      <div className={styles.placeDate}>{letter.placeDate}</div>
      <div className={styles.subject}>
        {letter.subject.map((line, index) => <div key={index}>{line}</div>)}
      </div>
      <p className={styles.para}>{letter.salutation},</p>
      {letter.paragraphs.map((paragraph, index) => <p key={index} className={styles.para}>{paragraph}</p>)}
      <p className={styles.para}>{letter.closing}</p>
      <div className={styles.signatures}>
        {letter.signatures.map((name, index) => (
          <div key={index} className={styles.signature}>
            <span className={styles.signLine} aria-hidden="true" />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

export function LetterGenerator({ initialTemplate = "job" }: { initialTemplate?: TemplateId }) {
  const [input, setInput] = useState<LetterInput>(() => emptyInput(initialTemplate, "CH"));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = getTemplate(params.get("t") ?? "");
    const countryParam = (params.get("c") ?? "").toUpperCase();
    const country = COUNTRY_OPTIONS.some((option) => option.code === countryParam) ? (countryParam as CountryCode) : undefined;
    setInput((current) => ({
      ...current,
      date: current.date || localToday(),
      template: fromQuery?.id ?? current.template,
      country: country ?? current.country,
    }));
  }, []);

  const set = <K extends keyof LetterInput>(key: K, value: LetterInput[K]) => setInput((current) => ({ ...current, [key]: value }));
  const text = (key: keyof LetterInput) => ({
    value: String(input[key] ?? ""),
    onChange: (event: { target: { value: string } }) => set(key, event.target.value as never),
  });

  const letter = useMemo(() => buildLetter(input), [input]);
  const template = getTemplate(input.template) ?? LETTER_TEMPLATES[0];
  const ch = input.country === "CH";
  const at = input.country === "AT";
  const needsReason = input.template === "objection" && input.country !== "DE" && !input.reason.trim();

  async function copy() {
    try {
      await navigator.clipboard.writeText(letterToText(letter));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const recipientLabel =
    input.template === "job" ? (at ? "Роботодавець (Dienstgeber)" : "Роботодавець (Arbeitgeber)")
      : input.template === "lease" ? (ch ? "Орендодавець або управитель (Verwaltung)" : "Орендодавець (Vermieter)")
        : input.template === "contract" ? "Компанія (провайдер, фітнес-клуб)"
          : "Установа, яка ухвалила рішення";

  return (
    <div className={styles.generator}>
      <style dangerouslySetInnerHTML={{ __html: PRINT_CSS }} />

      <form className={styles.form} onSubmit={(event) => event.preventDefault()} aria-label="Дані для листа">
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>1. Тип листа</legend>
          <div className={styles.templates} role="radiogroup" aria-label="Тип листа">
            {LETTER_TEMPLATES.map((item) => (
              <label key={item.id} className={styles.templateOption} data-checked={input.template === item.id}>
                <input
                  type="radio"
                  name="template"
                  value={item.id}
                  checked={input.template === item.id}
                  onChange={() => set("template", item.id)}
                />
                <span className={styles.templateLabel}>{item.label}</span>
                <span className={styles.templateGerman} lang="de">{item.german}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>2. Країна</legend>
          <div className={styles.segment} role="radiogroup" aria-label="Країна">
            {COUNTRY_OPTIONS.map((option) => (
              <label key={option.code} className={styles.segmentOption} data-checked={input.country === option.code}>
                <input type="radio" name="country" value={option.code} checked={input.country === option.code} onChange={() => set("country", option.code)} />
                <span className={styles.segmentCode}>{option.code}</span>
                <span className={styles.segmentName}>{option.label}</span>
              </label>
            ))}
          </div>
          <ul className={styles.tips} role="list">
            {template.tips[input.country].map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>3. Ваші дані</legend>
          <Field label="Ім'я та прізвище"><input className={styles.input} autoComplete="name" {...text("senderName")} /></Field>
          <Field label="Вулиця і номер будинку"><input className={styles.input} autoComplete="address-line1" {...text("senderStreet")} /></Field>
          <Field label="Індекс і місто" hint={ch ? "Наприклад: 8001 Zürich" : at ? "Наприклад: 1010 Wien" : "Наприклад: 10115 Berlin"}>
            <input className={styles.input} {...text("senderCity")} />
          </Field>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>4. Кому</legend>
          <Field label={recipientLabel}><input className={styles.input} autoComplete="organization" {...text("recipientName")} /></Field>
          <Field label="Вулиця і номер"><input className={styles.input} {...text("recipientStreet")} /></Field>
          <Field label="Індекс і місто"><input className={styles.input} {...text("recipientCity")} /></Field>
          <Toggle checked={input.registered} onChange={(value) => set("registered", value)}>
            Надсилаю рекомендованим листом ({at ? "Eingeschrieben" : "Einschreiben"})
          </Toggle>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>5. Деталі</legend>

          {input.template === "job" ? (
            <>
              <Field label="Табельний номер (Personalnummer)" hint="Необов'язково"><input className={styles.input} {...text("employeeNumber")} /></Field>
              <Toggle checked={input.requestReference} onChange={(value) => set("requestReference", value)}>
                Попросити характеристику ({at ? "Dienstzeugnis" : "Arbeitszeugnis"})
              </Toggle>
              <Toggle checked={input.vacation} onChange={(value) => set("vacation", value)}>Запитати про невикористану відпустку</Toggle>
            </>
          ) : null}

          {input.template === "lease" ? (
            <>
              <Field label="Адреса квартири" hint="Якщо порожньо — візьмемо вашу адресу з пункту 3"><input className={styles.input} {...text("propertyAddress")} /></Field>
              <Field label="Дата договору оренди" hint="Необов'язково"><input type="date" className={styles.input} {...text("contractDate")} /></Field>
              <Field label="IBAN для повернення застави" hint="Необов'язково"><input className={styles.input} inputMode="text" autoComplete="off" {...text("depositIban")} /></Field>
              <Field label="Другий орендар або чоловік / дружина" hint={ch ? "Для сімейного житла підписують обоє з подружжя" : "Якщо в договорі кілька орендарів, підписують усі"}>
                <input className={styles.input} {...text("coSigner")} />
              </Field>
              <Toggle checked={input.handover} onChange={(value) => set("handover", value)}>Попросити дату передачі квартири</Toggle>
            </>
          ) : null}

          {input.template === "contract" ? (
            <>
              <Field label="Що розриваєте">
                <select className={styles.input} value={input.contractKind} onChange={(event) => set("contractKind", event.target.value as ContractKind)}>
                  {(Object.keys(CONTRACT_LABELS) as ContractKind[]).map((kind) => <option key={kind} value={kind}>{CONTRACT_LABELS[kind]}</option>)}
                </select>
              </Field>
              <Field label="Номер клієнта або договору"><input className={styles.input} {...text("customerNumber")} /></Field>
              {input.contractKind === "mobile" ? (
                <Field label="Номер телефону"><input className={styles.input} inputMode="tel" autoComplete="tel" {...text("phoneNumber")} /></Field>
              ) : null}
              <Toggle checked={input.revokeDebit} onChange={(value) => set("revokeDebit", value)}>Відкликати дозвіл на списання коштів</Toggle>
              <Toggle checked={input.noRetention} onChange={(value) => set("noRetention", value)}>Заборонити дзвінки з пропозиціями залишитися</Toggle>
            </>
          ) : null}

          {input.template === "objection" ? (
            <>
              <Field label={ch ? "Дата рішення (Verfügung)" : "Дата рішення (Bescheid)"}><input type="date" className={styles.input} {...text("decisionDate")} /></Field>
              <Field label={ch ? "Номер справи (Dossier-Nr.)" : at ? "Номер справи (Geschäftszahl)" : "Номер справи (Aktenzeichen / BG-Nummer)"} hint="Є у верхній частині рішення">
                <input className={styles.input} {...text("fileNumber")} />
              </Field>
              <Field label="Про що рішення" hint="Коротко німецькою, напр.: Ablehnung der Mietkosten"><input className={styles.input} lang="de" {...text("decisionSubject")} /></Field>
              <Field label="Причина (обґрунтування)" hint="Пишіть німецькою. Для Німеччини можна залишити порожнім і надіслати пізніше.">
                <textarea className={`${styles.input} ${styles.textarea}`} rows={4} lang="de" {...text("reason")} />
              </Field>
              {needsReason ? <p className={styles.warning} role="status">Для {ch ? "Швейцарії" : "Австрії"} обґрунтування обов&apos;язкове — допишіть причину.</p> : null}
              <Toggle checked={input.fileAccess} onChange={(value) => set("fileAccess", value)}>Попросити доступ до матеріалів справи</Toggle>
            </>
          ) : null}

          {input.template === "job" || input.template === "lease" ? (
            <div className={styles.endChoice}>
              <span className={styles.label}>Дата завершення</span>
              <Toggle checked={input.endMode === "next"} onChange={(value) => set("endMode", value ? "next" : "date")}>На найближчу можливу дату</Toggle>
              {input.endMode === "date" ? (
                <Field label="Конкретна дата"><input type="date" className={styles.input} {...text("endDate")} /></Field>
              ) : null}
            </div>
          ) : null}
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>6. Місце і дата</legend>
          <Field label="Місто, де підписуєте"><input className={styles.input} {...text("place")} /></Field>
          <Field label="Дата листа"><input type="date" className={styles.input} {...text("date")} /></Field>
        </fieldset>
      </form>

      <section className={styles.previewCol} aria-labelledby="letter-preview">
        <div className={styles.previewHead}>
          <h2 id="letter-preview" className={styles.previewTitle}>Ваш лист</h2>
          <div className={styles.actions}>
            <button type="button" className={styles.actionButton} onClick={copy}>
              {copied ? <Check size={18} weight="bold" aria-hidden="true" /> : <Copy size={18} weight="bold" aria-hidden="true" />}
              {copied ? "Скопійовано" : "Копіювати текст"}
            </button>
            <button type="button" className={`${styles.actionButton} ${styles.actionPrimary}`} onClick={() => window.print()}>
              <Printer size={18} weight="bold" aria-hidden="true" />
              PDF / друк
            </button>
          </div>
          <p className={styles.privacy}>Усе залишається у вашому браузері: ми не зберігаємо й не надсилаємо ці дані. Для PDF оберіть «Зберегти як PDF» у вікні друку.</p>
          <span className="sr-only" aria-live="polite">{copied ? "Текст листа скопійовано" : ""}</span>
        </div>
        <LetterSheet letter={letter} />
      </section>

      <div data-letter-print="" className={styles.printOnly} aria-hidden="true">
        <LetterSheet letter={letter} print />
      </div>
    </div>
  );
}
