"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AppleLogo, ArrowUpRight, Article, BookOpenText, CalendarBlank, GlobeHemisphereWest, MapPin, ShoppingBagOpen, Toolbox, type Icon } from "@phosphor-icons/react";
import { appStoreLink } from "../../lib/links";
import type { Locale } from "../../lib/i18n";
import { ThemeToggle } from "./ThemeToggle";
import { FestiveGarland } from "./season/FestiveGarland";
import { SeasonRibbon } from "./season/SeasonRibbon";
import styles from "./SiteHeader.module.css";

type NavLink = { href: string; label: string; icon?: Icon };

const LABELS = {
  uk: { home: "Sweezy — на головну", app: "Завантажити", menu: "Відкрити меню", close: "Закрити меню", navigation: "Головна навігація", language: "Мова сайту", light: "Увімкнути світлу тему", dark: "Увімкнути темну тему", more: "Ще на сайті" },
  en: { home: "Sweezy — home", app: "Get Sweezy", menu: "Open menu", close: "Close menu", navigation: "Primary navigation", language: "Site language", light: "Switch to light theme", dark: "Switch to dark theme", more: "More on the site" },
  de: { home: "Sweezy — Startseite", app: "App laden", menu: "Menü öffnen", close: "Menü schließen", navigation: "Hauptnavigation", language: "Sprache der Website", light: "Helles Design aktivieren", dark: "Dunkles Design aktivieren", more: "Mehr auf der Website" },
} as const;

// Five top-level items, like the app's tab bar; everything else lives in the menu and footer.
const MAIN: Record<Locale, NavLink[]> = {
  uk: [
    { href: "/uk/guide", label: "Гайди", icon: BookOpenText },
    { href: "/uk/tools", label: "Інструменти", icon: Toolbox },
    { href: "/uk/events", label: "Події", icon: CalendarBlank },
    { href: "/uk/blog", label: "Блог", icon: Article },
    { href: "/uk/shop", label: "Магазин", icon: ShoppingBagOpen },
  ],
  en: [
    { href: "/en/countries", label: "Countries", icon: GlobeHemisphereWest },
    { href: "/en/guides", label: "Guides", icon: BookOpenText },
    { href: "/en/places", label: "Places", icon: MapPin },
    { href: "/en/blog", label: "Journal", icon: Article },
    { href: "/en/shop", label: "Shop", icon: ShoppingBagOpen },
  ],
  de: [
    { href: "/de/countries", label: "Länder", icon: GlobeHemisphereWest },
    { href: "/de/guides", label: "Ratgeber", icon: BookOpenText },
    { href: "/de/places", label: "Orte", icon: MapPin },
    { href: "/de/blog", label: "Journal", icon: Article },
    { href: "/de/shop", label: "Shop", icon: ShoppingBagOpen },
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
  if (/^\/(guide|tools|events|app|status-s-updates)(\/|$)/.test(rest)) return `/${target}`;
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
  const under = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  // The UA "Гайди" tab covers both the API guides (/uk/guide) and the canton guides (/uk/guides).
  const active = (href: string) => under(href) || (href === "/uk/guide" && under("/uk/guides"));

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
    {locale === "uk" ? <SeasonRibbon collapsed={compact} /> : null}
    <div className={styles.bar}>
      <Link href={home} className={styles.brand} aria-label={c.home} onClick={close}>
        <Image src="/brand/sweezy-mark.svg" alt="" width={32} height={32} priority />
        <strong>Sweezy</strong>
      </Link>
      <nav className={styles.nav} aria-label={c.navigation}>
        {MAIN[locale].map(item => {
          const ItemIcon = item.icon;
          const current = active(item.href);
          return <Link key={item.href} href={item.href} className={styles.navLink} aria-current={current ? "page" : undefined}>{ItemIcon && <ItemIcon aria-hidden="true" size={17} weight={current ? "fill" : "regular"} />}{item.label}</Link>;
        })}
      </nav>
      <div className={styles.actions}>
        <nav className={styles.languages} aria-label={c.language}>
          {(["uk", "en", "de"] as const).map(item => <Link key={item} href={localizedPath(pathname, item)} hrefLang={item} lang={item} data-selected={item === locale} aria-label={item === "uk" ? "Українська" : item === "de" ? "Deutsch" : "English"} onClick={close}>{item === "uk" ? "UA" : item.toUpperCase()}</Link>)}
        </nav>
        <ThemeToggle className={styles.themeToggle} labels={{ light: c.light, dark: c.dark }} />
        <a className={styles.app} href={appStoreLink("header")} data-placement="header" target="_blank" rel="noreferrer noopener"><AppleLogo aria-hidden="true" size={17} weight="fill" /><span>{c.app}</span><i aria-hidden="true"><ArrowUpRight size={14} weight="bold" /></i></a>
        <button ref={buttonRef} className={styles.menuButton} type="button" onClick={() => setOpen(value => !value)} aria-label={open ? c.close : c.menu} aria-expanded={open} aria-controls="site-mobile-menu"><span data-open={open}><i /><i /></span></button>
      </div>
      <nav id="site-mobile-menu" className={styles.mobile} hidden={!open} aria-label={c.navigation}>
        <ul className={styles.mobileMain}>
          {MAIN[locale].map(item => {
            const ItemIcon = item.icon;
            return <li key={item.href}><Link href={item.href} onClick={close} aria-current={active(item.href) ? "page" : undefined}><span className={styles.mobileIcon}>{ItemIcon && <ItemIcon aria-hidden="true" size={19} />}</span><span className={styles.mobileText}>{item.label}</span><Chevron /></Link></li>;
          })}
        </ul>
        <p className={styles.mobileLabel}>{c.more}</p>
        <ul className={styles.mobileMore}>
          {MORE[locale].map(item => <li key={item.href}><Link href={item.href} onClick={close}>{item.label}</Link></li>)}
        </ul>
        <a className={styles.mobileApp} href={appStoreLink("header-menu")} data-placement="header-menu" target="_blank" rel="noreferrer noopener"><AppleLogo aria-hidden="true" size={19} weight="fill" />{c.app}</a>
      </nav>
      <FestiveGarland hidden={compact || open} />
    </div>
  </header>;
}
