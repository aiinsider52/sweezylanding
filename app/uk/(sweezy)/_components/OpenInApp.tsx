"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { APP_STORE_URL } from "../../../../lib/site/config";
import styles from "./ui.module.css";

/**
 * Tries the app's custom scheme on iPhone and falls back to the App Store
 * when the app does not take over. Elsewhere it opens the App Store page.
 */
export function OpenInApp({ deepLink, label = "Відкрити в застосунку", variant = "lime" }: { deepLink: string; label?: string; variant?: "lime" | "dark" }) {
  const onClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (!isIOS) return;
    event.preventDefault();
    const started = Date.now();
    const timer = window.setTimeout(() => {
      if (document.visibilityState === "visible" && Date.now() - started < 2500) window.location.href = APP_STORE_URL;
    }, 1400);
    const cancel = () => {
      if (document.visibilityState === "hidden") window.clearTimeout(timer);
    };
    document.addEventListener("visibilitychange", cancel, { once: true });
    window.location.href = deepLink;
  };

  return (
    <a href={APP_STORE_URL} onClick={onClick} className={`${styles.button} ${styles[variant]} ${styles.block}`} data-cta="open-in-app">
      <span>{label}</span>
      <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
    </a>
  );
}
