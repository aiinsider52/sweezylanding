"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Snowflake, X } from "@phosphor-icons/react";
import { plural } from "../../../lib/site/config";
import styles from "./season.module.css";

const DISMISS_KEY = "sweezy-season-ribbon";

type Counts = { markets: number; ukrainian: number };

/** Black strip above the header in the festive season, linking to the Christmas markets. */
export function SeasonRibbon({ collapsed = false }: { collapsed?: boolean }) {
  const [counts, setCounts] = useState<Counts | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(DISMISS_KEY) === "off") setDismissed(true);
    } catch {}
    if (document.documentElement.getAttribute("data-season") !== "on") return;
    let cancelled = false;
    fetch("/api/season")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: Counts | null) => {
        if (!cancelled && data && typeof data.markets === "number") setCounts(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "off");
    } catch {}
  };

  const markets = counts?.markets ?? null;
  const toHolidays = markets === 0;

  return (
    <div className={`${styles.ribbon} ${styles.gate}`} data-collapsed={collapsed ? "true" : "false"}>
      <Link href={toHolidays ? "/uk#svyata" : "/uk/events?season=markets"} className={styles.ribbonLink} data-cta="season-ribbon" tabIndex={collapsed ? -1 : undefined}>
        <Snowflake size={15} weight="bold" aria-hidden="true" />
        {toHolidays ? (
          <span>Що зачинено на свята в CH, DE, AT</span>
        ) : markets ? (
          <span>
            <strong>{markets}</strong> {plural(markets, ["різдвяний ярмарок", "різдвяні ярмарки", "різдвяних ярмарків"])} у CH, DE, AT
          </span>
        ) : (
          <span>Різдвяні ярмарки у CH, DE, AT</span>
        )}
        <ArrowRight size={14} weight="bold" aria-hidden="true" />
      </Link>
      <button type="button" className={styles.ribbonClose} onClick={dismiss} aria-label="Сховати смужку" tabIndex={collapsed ? -1 : undefined}>
        <X size={14} weight="bold" aria-hidden="true" />
      </button>
    </div>
  );
}
