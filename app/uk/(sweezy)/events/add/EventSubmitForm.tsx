"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { COUNTRIES, SUPPORT_EMAIL, type CountryCode } from "../../../../../lib/site/config";
import { EVENT_CATEGORIES, EVENT_CITIES, REGIONS, categoryLabel, regionName } from "../../../../../lib/site/events";
import { CheckField, Honeypot, SelectField, TextAreaField, TextField } from "../_shared/fields";
import { localDateTimeValue, mailtoHref, postSubmission } from "../_shared/submit";
import styles from "../events.module.css";

type Form = {
  title: string;
  description: string;
  category: string;
  country_code: CountryCode;
  subdivision_code: string;
  city: string;
  venue_name: string;
  address: string;
  starts_at: string;
  ends_at: string;
  is_free: boolean;
  price_info: string;
  organizer_name: string;
  email: string;
  telegram: string;
  phone: string;
  confirm: boolean;
  consent: boolean;
  website: string;
};

const INITIAL: Form = {
  title: "",
  description: "",
  category: "",
  country_code: "CH",
  subdivision_code: "",
  city: "",
  venue_name: "",
  address: "",
  starts_at: "",
  ends_at: "",
  is_free: true,
  price_info: "",
  organizer_name: "",
  email: "",
  telegram: "",
  phone: "",
  confirm: false,
  consent: false,
  website: "",
};

const MESSAGES: Record<string, string> = {
  title: "Вкажіть назву (від 3 символів).",
  description: "Опишіть подію (від 10 символів).",
  category: "Оберіть категорію.",
  country_code: "Оберіть країну.",
  subdivision_code: "Оберіть кантон або землю.",
  city: "Вкажіть місто.",
  starts_at: "Вкажіть дату й час початку (не в минулому).",
  ends_at: "Кінець не може бути раніше за початок.",
  price_info: "Вкажіть вартість або позначте, що вхід безкоштовний.",
  organizer_name: "Вкажіть організатора.",
  email: "Вкажіть коректний email.",
  confirm: "Підтвердьте, що подія реальна й публічна.",
  consent: "Потрібна згода на зв’язок щодо заявки.",
};

const FIELD_ORDER = Object.keys(MESSAGES);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(form: Form, now: Date): string[] {
  const errors: string[] = [];
  if (form.title.trim().length < 3) errors.push("title");
  if (form.description.trim().length < 10) errors.push("description");
  if (!form.category) errors.push("category");
  if (!form.subdivision_code) errors.push("subdivision_code");
  if (!form.city.trim()) errors.push("city");
  const start = form.starts_at ? new Date(form.starts_at) : null;
  if (!start || Number.isNaN(start.getTime()) || start.getTime() < now.getTime() - 60 * 60 * 1000) errors.push("starts_at");
  if (form.ends_at && start && new Date(form.ends_at).getTime() < start.getTime()) errors.push("ends_at");
  if (!form.is_free && !form.price_info.trim()) errors.push("price_info");
  if (!form.organizer_name.trim()) errors.push("organizer_name");
  if (!EMAIL_RE.test(form.email.trim())) errors.push("email");
  if (!form.confirm) errors.push("confirm");
  if (!form.consent) errors.push("consent");
  return errors;
}

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "fallback" } | { kind: "rate_limited" };

export function EventSubmitForm() {
  const [form, setForm] = useState<Form>(INITIAL);
  const [errors, setErrors] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [minStart, setMinStart] = useState<string | undefined>(undefined);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMinStart(localDateTimeValue(new Date())), []);
  useEffect(() => {
    if (status.kind !== "idle" && status.kind !== "sending") statusRef.current?.focus();
  }, [status.kind]);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (errors.includes(key as string)) setErrors((current) => current.filter((item) => item !== key));
  };

  const regionLabel = form.country_code === "CH" ? "Кантон" : "Земля";
  const error = (key: string) => (errors.includes(key) ? MESSAGES[key] : undefined);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(form, new Date());
    setErrors(found);
    if (found.length) {
      const first = FIELD_ORDER.find((key) => found.includes(key));
      if (first) document.getElementById(`ev-${first}`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    const result = await postSubmission("event", { ...form });
    if (result.state === "sent") setStatus({ kind: "sent" });
    else if (result.state === "invalid") {
      setErrors(result.fields.filter((field) => MESSAGES[field]));
      setStatus(result.fields.some((field) => MESSAGES[field]) ? { kind: "idle" } : { kind: "fallback" });
    } else if (result.state === "rate_limited") setStatus({ kind: "rate_limited" });
    else setStatus({ kind: "fallback" });
  }

  const mailto = mailtoHref(`Нова подія для афіші: ${form.title}`, [
    ["Назва", form.title],
    ["Категорія", form.category ? categoryLabel(form.category) : ""],
    ["Країна", form.country_code],
    [regionLabel, form.subdivision_code ? regionName(form.country_code, form.subdivision_code) : ""],
    ["Місто", form.city],
    ["Місце", form.venue_name],
    ["Адреса", form.address],
    ["Початок", form.starts_at.replace("T", " ")],
    ["Кінець", form.ends_at.replace("T", " ")],
    ["Вартість", form.is_free ? "Безкоштовно" : form.price_info],
    ["Організатор", form.organizer_name],
    ["Email", form.email],
    ["Telegram", form.telegram],
    ["Телефон", form.phone],
    ["Опис", form.description],
  ]);

  if (status.kind === "sent") {
    return (
      <div className={styles.status} ref={statusRef} tabIndex={-1} role="status">
        <p className={styles.statusTitle}>Дякуємо! Подію надіслано на модерацію.</p>
        <p>Команда Sweezy перевірить деталі й за потреби напише на {form.email}. Після публікації подія з’явиться в афіші.</p>
        <p><Link href="/uk/events" className={styles.mailLink}>Повернутися до афіші</Link></p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-describedby="ev-moderation">
      <Honeypot value={form.website} onChange={(value) => set("website", value)} />

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Подія</legend>
        <TextField id="ev-title" label="Назва" required minLength={3} maxLength={120} value={form.title} error={error("title")} onChange={(e) => set("title", e.target.value)} />
        <TextAreaField
          id="ev-description"
          label="Опис"
          hint="Що відбудеться, для кого, мова події, чи потрібна реєстрація."
          required
          minLength={10}
          maxLength={2000}
          value={form.description}
          error={error("description")}
          onChange={(e) => set("description", e.target.value)}
        />
        <SelectField id="ev-category" label="Категорія" required value={form.category} error={error("category")} onChange={(e) => set("category", e.target.value)}>
          <option value="">Оберіть категорію</option>
          {EVENT_CATEGORIES.map((category) => (
            <option key={category.value} value={category.value}>{category.label}</option>
          ))}
        </SelectField>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Місце</legend>
        <div className={styles.row2}>
          <SelectField
            id="ev-country_code"
            label="Країна"
            required
            value={form.country_code}
            error={error("country_code")}
            onChange={(e) => {
              setForm((current) => ({ ...current, country_code: e.target.value as CountryCode, subdivision_code: "" }));
            }}
          >
            {COUNTRIES.map((country) => (
              <option key={country.code} value={country.code}>{country.name}</option>
            ))}
          </SelectField>
          <SelectField id="ev-subdivision_code" label={regionLabel} required value={form.subdivision_code} error={error("subdivision_code")} onChange={(e) => set("subdivision_code", e.target.value)}>
            <option value="">Оберіть</option>
            {REGIONS[form.country_code].map((region) => (
              <option key={region.code} value={region.code}>{region.name}</option>
            ))}
          </SelectField>
        </div>
        <TextField
          id="ev-city"
          label="Місто"
          required
          maxLength={120}
          list="ev-city-options"
          autoComplete="address-level2"
          value={form.city}
          error={error("city")}
          onChange={(e) => set("city", e.target.value)}
        />
        <datalist id="ev-city-options">
          {EVENT_CITIES.filter((city) => city.country === form.country_code).map((city) => (
            <option key={city.name} value={city.name}>{city.uk}</option>
          ))}
        </datalist>
        <div className={styles.row2}>
          <TextField id="ev-venue_name" label="Назва місця" optional maxLength={150} value={form.venue_name} onChange={(e) => set("venue_name", e.target.value)} />
          <TextField id="ev-address" label="Адреса" optional maxLength={255} autoComplete="street-address" value={form.address} onChange={(e) => set("address", e.target.value)} />
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Час і вартість</legend>
        <div className={styles.row2}>
          <TextField id="ev-starts_at" type="datetime-local" label="Початок" required min={minStart} value={form.starts_at} error={error("starts_at")} onChange={(e) => set("starts_at", e.target.value)} />
          <TextField id="ev-ends_at" type="datetime-local" label="Кінець" optional min={form.starts_at || minStart} value={form.ends_at} error={error("ends_at")} onChange={(e) => set("ends_at", e.target.value)} />
        </div>
        <CheckField id="ev-is_free" checked={form.is_free} onChange={(e) => set("is_free", e.target.checked)}>
          Вхід безкоштовний
        </CheckField>
        {!form.is_free ? (
          <TextField
            id="ev-price_info"
            label="Вартість"
            hint="Наприклад: 15 CHF, діти до 12 років безкоштовно."
            required
            maxLength={100}
            value={form.price_info}
            error={error("price_info")}
            onChange={(e) => set("price_info", e.target.value)}
          />
        ) : null}
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Організатор</legend>
        <TextField id="ev-organizer_name" label="Організатор" hint="Людина, громада чи організація." required maxLength={100} autoComplete="organization" value={form.organizer_name} error={error("organizer_name")} onChange={(e) => set("organizer_name", e.target.value)} />
        <TextField id="ev-email" type="email" label="Email для зв’язку" hint="Не публікується." required maxLength={254} autoComplete="email" inputMode="email" value={form.email} error={error("email")} onChange={(e) => set("email", e.target.value)} />
        <div className={styles.row2}>
          <TextField id="ev-telegram" label="Telegram" optional maxLength={64} placeholder="@username" value={form.telegram} onChange={(e) => set("telegram", e.target.value)} />
          <TextField id="ev-phone" type="tel" label="Телефон" optional maxLength={40} autoComplete="tel" inputMode="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className="sr-only">Підтвердження</legend>
        <CheckField id="ev-confirm" checked={form.confirm} error={error("confirm")} onChange={(e) => set("confirm", e.target.checked)}>
          Подія реальна, публічна й відкрита для відвідувачів.
        </CheckField>
        <CheckField id="ev-consent" checked={form.consent} error={error("consent")} onChange={(e) => set("consent", e.target.checked)}>
          Погоджуюся, що команда Sweezy може зв’язатися зі мною щодо цієї події. Деталі — у{" "}
          <Link href="/privacy">Datenschutz</Link>.
        </CheckField>
      </fieldset>

      {status.kind === "fallback" || status.kind === "rate_limited" ? (
        <div className={`${styles.status} ${styles.statusError}`} ref={statusRef} tabIndex={-1} role="alert">
          <p className={styles.statusTitle}>
            {status.kind === "rate_limited" ? "Забагато спроб за короткий час." : "Не вдалося надіслати форму."}
          </p>
          <p>
            Надішліть подію листом — ми підготували текст з вашими даними:{" "}
            <a className={styles.mailLink} href={mailto}>написати на {SUPPORT_EMAIL}</a>
          </p>
        </div>
      ) : null}

      <div className={styles.submitRow}>
        <button type="submit" className={styles.submit} disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Надсилаємо…" : "Надіслати на модерацію"}
        </button>
        <p id="ev-moderation" className={styles.note}>
          Кожну подію перед публікацією перевіряє команда Sweezy.
        </p>
      </div>
    </form>
  );
}
