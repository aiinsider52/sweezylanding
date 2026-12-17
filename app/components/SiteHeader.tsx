"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { APP_STORE_URL } from "../../lib/links";
import type { Locale } from "../../lib/i18n";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./SiteHeader.module.css";

type NavLink = { href: string; label: string };

const LABELS = {
  uk: { home: "Sweezy — на головну", app: "Завантажити", menu: "Відкрити меню", close: "Закрити меню", navigation: "Головна навігація", language: "Мова сайту", light: "Увімкнути світлу тему", dark: "Увімкнути темну тему", more: "Ще на сайті" },
  en: { home: "Sweezy — home", app: "Get Sweezy", menu: "Open menu", close: "Close menu", navigation: "Primary navigation", language: "Site language", light: "Switch to light theme", dark: "Switch to dark theme", more: "More on the site" },
  de: { home: "Sweezy — Startseite", app: "App laden", menu: "Menü öffnen", close: "Menü schließen", navigation: "Hauptnavigation", language: "Sprache der Website", light: "Helles Design aktivieren", dark: "Dunkles Design aktivieren", more: "Mehr auf der Website" },
} as const;

// Five top-level items, like the app's tab bar; everything else lives in the menu and footer.
const MAIN: Record<Locale, NavLink[]> = {
  uk: [
    { href: "/uk/guide", label: "Гайди" },
    { href: "/uk/tools", label: "Інструменти" },
    { href: "/uk/events", label: "Події" },
    { href: "/uk/blog", label: "Блог" },
    { href: "/uk/shop", label: "Магазин" },
  ],
  en: [
    { href: "/en/countries", label: "Countries" },
    { href: "/en/guides", label: "Guides" },
    { href: "/en/places", label: "Places" },
    { href: "/en/blog", label: "Journal" },
    { href: "/en/shop", label: "Shop" },
  ],
  de: [
    { href: "/de/countries", label: "Länder" },
    { href: "/de/guides", label: "Ratgeber" },
    { href: "/de/places", label: "Orte" },
    { href: "/de/blog", label: "Journal" },
    { href: "/de/shop", label: "Shop" },
  ],
};

const MORE: Record<Locale, NavLink[]> = {
  uk: [
    { href: "/uk/countries", label: "Країни DACH" },
    { href: "/uk/community", label: "Спільнота" },
    { href: "/uk/services", label: "Українські послуги" },
    { href: "/uk/jobs", label: "Робота у Швейцарії" },
    { href: "/uk/places", label: "Красиві місця" },
    { href: "/uk/resources", label: "Безкоштовні PDF" },
  ],
  en: [
    { href: "/en/community", label: "Community" },
    { href: "/en/jobs", label: "Jobs in Switzerland" },
    { href: "/en/planning", label: "Trip planning" },
    { href: "/en/resources", label: "Free PDF guides" },
    { href: "/en/starter-kit", label: "Your first week" },
  ],
  de: [
    { href: "/de/community", label: "Community" },
    { href: "/de/jobs", label: "Jobs in der Schweiz" },
    { href: "/de/planning", label: "Reiseplanung" },
    { href: "/de/resources", label: "Kostenlose PDFs" },
    { href: "/de/starter-kit", label: "Deine erste Woche" },
  ],
};

// Keep the visitor on the same page when switching language. Blog slugs differ
// per locale, the Zurich registration guide is English-only and the service
// catalogue exists only under /uk, so those fall back to the nearest index.
function localizedPath(pathname: string, target: Locale) {
  const match = pathname.match(/^\/(uk|en|de)(\/.*)?$/);
  if (!match) return `/${target}`;
  const rest = match[2] ?? "";
  if (match[1] === target) return pathname;
  if (/^\/services(\/|$)/.test(rest)) return `/${target}`;
  if (/^\/(guide|tools|events|app)(\/|$)/.test(rest)) return `/${target}`;
  if (/^\/blog\/[^/]+/.test(rest)) return `/${target}/blog`;
  if (/^\/guides\/zurich\/registration/.test(rest)) return `/${target}/guides`;
  return `/${target}${rest}`;
}

function Chevron() {
  return <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function SiteHeader() {
  const pathname = usePathname() || "/en";
  const segment = pathname.split("/")[1];
  const locale: Locale = segment === "uk" || segment === "de" ? segment : "en";
  const c = LABELS[locale];
  const home = `/${locale}`;
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    let frame: number | null = null;
    const update = () => {
      frame = null;
      setCompact(previous => window.scrollY > 96 ? true : window.scrollY < 24 ? false : previous);
    };
    const scroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", scroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const breakpoint = window.matchMedia("(max-width: 1020px)");
    const resize = () => setOpen(false);
    document.addEventListener("keydown", keydown);
    breakpoint.addEventListener("change", resize);
    return () => {
      document.removeEventListener("keydown", keydown);
      breakpoint.removeEventListener("change", resize);
    };
  }, [open]);

  return <header id="site-header" className={styles.header} data-compact={compact}>
    {open && <button type="button" className={styles.scrim} onClick={close} tabIndex={-1} aria-label={c.close} />}
    <div className={styles.bar}>
      <Link href={home} className={styles.brand} aria-label={c.home} onClick={close}>
        <Image src="/brand/sweezy-mark.svg" alt="" width={32} height={32} priority />
        <strong>Sweezy</strong>
      </Link>
      <nav className={styles.nav} aria-label={c.navigation}>
        {MAIN[locale].map(item => <Link key={item.href} href={item.href} className={styles.navLink} aria-current={active(item.href) ? "page" : undefined}>{item.label}</Link>)}
      </nav>
      <div className={styles.actions}>
        <nav className={styles.languages} aria-label={c.language}>
          {(["uk", "en", "de"] as const).map(item => <Link key={item} href={localizedPath(pathname, item)} hrefLang={item} lang={item} data-selected={item === locale} aria-label={item === "uk" ? "Українська" : item === "de" ? "Deutsch" : "English"} onClick={close}>{item === "uk" ? "UA" : item.toUpperCase()}</Link>)}
        </nav>
        <ThemeToggle className={styles.themeToggle} labels={{ light: c.light, dark: c.dark }} />
        <a className={styles.app} href={APP_STORE_URL} target="_blank" rel="noreferrer noopener">{c.app}</a>
        <button ref={buttonRef} className={styles.menuButton} type="button" onClick={() => setOpen(value => !value)} aria-label={open ? c.close : c.menu} aria-expanded={open} aria-controls="site-mobile-menu"><span data-open={open}><i /><i /></span></button>
      </div>
      <nav id="site-mobile-menu" className={styles.mobile} hidden={!open} aria-label={c.navigation}>
        <ul className={styles.mobileMain}>
          {MAIN[locale].map(item => <li key={item.href}><Link href={item.href} onClick={close} aria-current={active(item.href) ? "page" : undefined}>{item.label}<Chevron /></Link></li>)}
        </ul>
        <p className={styles.mobileLabel}>{c.more}</p>
        <ul className={styles.mobileMore}>
          {MORE[locale].map(item => <li key={item.href}><Link href={item.href} onClick={close}>{item.label}</Link></li>)}
        </ul>
        <a className={styles.mobileApp} href={APP_STORE_URL} target="_blank" rel="noreferrer noopener">{c.app}</a>
      </nav>
    </div>
  </header>;
}
