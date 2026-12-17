"use client";

import { useMemo, useState } from "react";
import { calculateFreibetrag, formatEuro } from "../../../../../lib/site/freibetrag";
import styles from "./freibetrag.module.css";

function parseAmount(value: string) {
  const normalized = value.replace(/\s/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
  const number = Number.parseFloat(normalized);
  return Number.isFinite(number) && number >= 0 ? number : 0;
}

export function FreibetragCalculator() {
  const [gross, setGross] = useState("");
  const [net, setNet] = useState("");
  const [child, setChild] = useState(false);

  const grossValue = parseAmount(gross);
  const netValue = parseAmount(net);
  const result = useMemo(() => calculateFreibetrag(grossValue, netValue, child), [grossValue, netValue, child]);
  const hasGross = grossValue > 0;
  const hasNet = netValue > 0;
  const netAboveGross = hasNet && hasGross && netValue > grossValue;

  return (
    <div className={styles.calc}>
      <form className={styles.form} onSubmit={(event) => event.preventDefault()} aria-label="Дохід від роботи">
        <label className={styles.field}>
          <span className={styles.label}>Зарплата брутто за місяць, €</span>
          <input className={styles.input} inputMode="decimal" autoComplete="off" placeholder="напр. 1000" value={gross} onChange={(event) => setGross(event.target.value)} />
          <span className={styles.hint}>Brutto — сума до податків і внесків, з розрахункового листка (Lohnabrechnung).</span>
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Зарплата нетто за місяць, €</span>
          <input className={styles.input} inputMode="decimal" autoComplete="off" placeholder="напр. 800" value={net} onChange={(event) => setNet(event.target.value)} />
          <span className={styles.hint}>Netto — сума, яка надходить на рахунок.</span>
        </label>
        <label className={styles.toggle}>
          <input type="checkbox" checked={child} onChange={(event) => setChild(event.target.checked)} />
          <span>У мене є неповнолітня дитина (живе зі мною або я її батько чи мати)</span>
        </label>
        {netAboveGross ? <p className={styles.warning} role="status">Нетто не може бути більшим за брутто — перевірте суми.</p> : null}
      </form>

      <section className={styles.result} aria-live="polite" aria-labelledby="result-title">
        <h2 id="result-title" className={styles.resultLabel}>Не враховується (Freibetrag)</h2>
        <p className={styles.total}>{hasGross ? formatEuro(result.total) : "—"}</p>

        <dl className={styles.breakdown}>
          <div>
            <dt>Базова сума (Grundfreibetrag)</dt>
            <dd>{hasGross ? formatEuro(result.base) : "до 100,00 €"}</dd>
          </div>
          {result.steps.map((step) => (
            <div key={step.label}>
              <dt>{Math.round(step.rate * 100)}% від частини брутто {step.label}</dt>
              <dd>{hasGross ? formatEuro(step.amount) : "—"}</dd>
            </div>
          ))}
        </dl>

        <dl className={styles.summary}>
          <div>
            <dt>Залишається вам із зарплати</dt>
            <dd>{hasGross && hasNet ? formatEuro(result.kept) : "—"}</dd>
          </div>
          <div>
            <dt>Jobcenter зарахує як дохід (anrechenbares Einkommen)</dt>
            <dd>{hasGross && hasNet ? formatEuro(result.countable) : "—"}</dd>
          </div>
        </dl>
        <p className={styles.explain}>
          На суму «зарахує як дохід» зменшується виплата Bürgergeld. Верхня межа для відсотків — {formatEuro(result.upperLimit).replace(",00", "")} брутто{child ? " (з дитиною)" : ""}.
        </p>
      </section>
    </div>
  );
}
