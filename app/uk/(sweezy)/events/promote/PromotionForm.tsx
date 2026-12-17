"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { COUNTRIES, SUPPORT_EMAIL, type CountryCode } from "../../../../../lib/site/config";
import { EVENT_CITIES } from "../../../../../lib/site/events";
import { CheckField, Honeypot, SelectField, TextAreaField, TextField } from "../_shared/fields";
import { localDateValue, mailtoHref, postSubmission } from "../_shared/submit";
import styles from "../events.module.css";

type Option = "featured" | "city-pin";

type Form = {
  name: string;
  email: string;
  event: string;
  option: Option;
  country_code: CountryCode;
  city: string;
  start_week: string;
  weeks: string;
  comment: string;
  consent: boolean;
  website: string;
};

const MESSAGES: Record<string, string> = {
  name: "Вкажіть ім’я або назву організації.",
  email: "Вкажіть коректний email — на нього надішлемо рахунок.",
  event: "Вкажіть назву події або посилання на неї.",
  option: "Оберіть формат.",
  country_code: "Оберіть країну.",
  city: "Для закріпу вкажіть місто.",
  start_week: "Оберіть дату початку.",
  weeks: "Від 1 до 12 тижнів.",
  consent: "Потрібна згода на зв’язок щодо заявки.",
};

const ORDER = ["option", "event", "country_code", "city", "start_week", "weeks", "name", "email", "consent"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const OPTION_LABEL: Record<Option, string> = { featured: "Рекомендуємо", "city-pin": "Закріп у місті" };

function validate(form: Form): string[] {
  const errors: string[] = [];
  if (!form.name.trim()) errors.push("name");
  if (!EMAIL_RE.test(form.email.trim())) errors.push("email");
  if (form.event.trim().length < 3) errors.push("event");
  if (form.option === "city-pin" && !form.city.trim()) errors.push("city");
  if (!form.start_week) errors.push("start_week");
  const weeks = Number(form.weeks);
  if (!Number.isInteger(weeks) || weeks < 1 || weeks > 12) errors.push("weeks");
  if (!form.consent) errors.push("consent");
  return errors;
}

type Status = "idle" | "sending" | "sent" | "fallback" | "rate_limited";

export function PromotionForm() {
  const [form, setForm] = useState<Form>({
    name: "",
    email: "",
    event: "",
    option: "featured",
    country_code: "CH",
    city: "",
    start_week: "",
    weeks: "1",
    comment: "",
    consent: false,
    website: "",
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [today, setToday] = useState<string | undefined>(undefined);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => setToday(localDateValue(new Date())), []);
  useEffect(() => {
    if (status === "sent" || status === "fallback" || status === "rate_limited") statusRef.current?.focus();
  }, [status]);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (errors.includes(key as string)) setErrors((current) => current.filter((item) => item !== key));
  };
  const error = (key: string) => (errors.includes(key) ? MESSAGES[key] : undefined);
  const currency = form.country_code === "CH" ? "CHF" : "€";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (found.length) {
      const first = ORDER.find((key) => found.includes(key));
      if (first) document.getElementById(`pr-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    const result = await postSubmission("promotion", { ...form, weeks: Number(form.weeks) });
    if (result.state === "sent") setStatus("sent");
    else if (result.state === "invalid" && result.fields.some((field) => MESSAGES[field])) {
      setErrors(result.fields.filter((field) => MESSAGES[field]));
      setStatus("idle");
    } else if (result.state === "rate_limited") setStatus("rate_limited");
    else setStatus("fallback");
  }

  const mailto = mailtoHref(`Заявка на просування: ${form.event}`, [
    ["Формат", OPTION_LABEL[form.option]],
    ["Подія", form.event],
    ["Країна", form.country_code],
    ["Місто", form.city],
    ["Початок", form.start_week],
    ["Тижнів", form.weeks],
    ["Ім’я", form.name],
    ["Email", form.email],
    ["Коментар", form.comment],
  ]);

  if (status === "sent") {
    return (
      <div className={styles.status} ref={statusRef} tabIndex={-1} role="status">
        <p className={styles.statusTitle}>Заявку отримано.</p>
        <p>
          Ми перевіримо подію та вільні тижні й надішлемо підтвердження з рахунком на {form.email}. Розміщення
          починається після оплати.
        </p>
        <p><Link href="/uk/events" className={styles.mailLink}>Повернутися до афіші</Link></p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <Honeypot value={form.website} onChange={(value) => set("website", value)} />

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Формат</legend>
        <div className={styles.options} role="radiogroup" aria-label="Формат просування">
          {(["featured", "city-pin"] as Option[]).map((option) => (
            <label key={option} className={styles.optionCard}>
              <input
                type="radio"
                name="option"
                id={option === "featured" ? "pr-option" : undefined}
                value={option}
                checked={form.option === option}
                onChange={() => set("option", option)}
              />
              <span className={styles.optionTitle}>{OPTION_LABEL[option]}</span>
              <span className={styles.optionPrice}>
                від <mark>19 {currency}</mark> за тиждень
              </span>
              <span className={styles.optionText}>
                {option === "featured"
                  ? "Подія у слоті над усією афішею."
                  : "Подія першою в списку, коли шукають у вашому місті."}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Подія</legend>
        <TextField
          id="pr-event"
          label="Назва події або посилання"
          hint="Якщо подія ще не в афіші, спершу додайте її через форму «Додати подію»."
          required
          maxLength={300}
          value={form.event}
          error={error("event")}
          onChange={(e) => set("event", e.target.value)}
        />
        <div className={styles.row2}>
          <SelectField id="pr-country_code" label="Країна" required value={form.country_code} error={error("country_code")} onChange={(e) => set("country_code", e.target.value as CountryCode)}>
            {COUNTRIES.map((country) => (
              <option key={country.code} value={country.code}>{country.name}</option>
            ))}
          </SelectField>
          <TextField
            id="pr-city"
            label="Місто"
            optional={form.option !== "city-pin"}
            required={form.option === "city-pin"}
            list="pr-city-options"
            maxLength={120}
            value={form.city}
            error={error("city")}
            onChange={(e) => set("city", e.target.value)}
          />
          <datalist id="pr-city-options">
            {EVENT_CITIES.filter((city) => city.country === form.country_code).map((city) => (
              <option key={city.name} value={city.name}>{city.uk}</option>
            ))}
          </datalist>
        </div>
        <div className={styles.row2}>
          <TextField id="pr-start_week" type="date" label="З якої дати" required min={today} value={form.start_week} error={error("start_week")} onChange={(e) => set("start_week", e.target.value)} />
          <TextField
            id="pr-weeks"
            type="number"
            label="Кількість тижнів"
            required
            min={1}
            max={12}
            step={1}
            inputMode="numeric"
            value={form.weeks}
            error={error("weeks")}
            onChange={(e) => set("weeks", e.target.value)}
          />
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Контакт для рахунку</legend>
        <TextField id="pr-name" label="Ім’я або організація" required maxLength={100} autoComplete="name" value={form.name} error={error("name")} onChange={(e) => set("name", e.target.value)} />
        <TextField id="pr-email" type="email" label="Email" required maxLength={254} autoComplete="email" inputMode="email" value={form.email} error={error("email")} onChange={(e) => set("email", e.target.value)} />
        <TextAreaField id="pr-comment" label="Коментар" optional maxLength={1000} value={form.comment} onChange={(e) => set("comment", e.target.value)} />
        <CheckField id="pr-consent" checked={form.consent} error={error("consent")} onChange={(e) => set("consent", e.target.checked)}>
          Погоджуюся, що команда Sweezy зв’яжеться зі мною щодо цієї заявки. Деталі — у <Link href="/privacy">Datenschutz</Link>.
        </CheckField>
      </fieldset>

      {status === "fallback" || status === "rate_limited" ? (
        <div className={`${styles.status} ${styles.statusError}`} ref={statusRef} tabIndex={-1} role="alert">
          <p className={styles.statusTitle}>{status === "rate_limited" ? "Забагато спроб за короткий час." : "Не вдалося надіслати форму."}</p>
          <p>
            Надішліть заявку листом — текст уже підготовлено: <a className={styles.mailLink} href={mailto}>написати на {SUPPORT_EMAIL}</a>
          </p>
        </div>
      ) : null}

      <div className={styles.submitRow}>
        <button type="submit" className={styles.submit} disabled={status === "sending"}>
          {status === "sending" ? "Надсилаємо…" : "Надіслати заявку"}
        </button>
        <p className={styles.note}>Заявка ні до чого не зобов’язує. Остаточну ціну назвемо в листі до оплати.</p>
      </div>
    </form>
  );
}
