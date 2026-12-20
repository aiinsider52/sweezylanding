"use client";

import { useEffect, useState } from "react";
import { plural } from "../../../lib/site/config";
import { daysToNewYear } from "../../../lib/site/season";
import styles from "./season.module.css";

/** Days left until 1 January, computed in the visitor's browser (the page itself is cached). */
export function NewYearCountdown() {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setDays(daysToNewYear());
    update();
    const timer = window.setInterval(update, 60 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (!days) return <div className={styles.countdown} aria-hidden="true" />;

  return (
    <div className={styles.countdown}>
      <p>До Нового року</p>
      <div className={styles.countdownValue}>
        {days}
        <small>{plural(days, ["день", "дні", "днів"])}</small>
      </div>
    </div>
  );
}
