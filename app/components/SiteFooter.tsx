"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "../../lib/locale-context";
import { translations, type Locale } from "../../lib/i18n";
import { APP_STORE_URL, FACEBOOK_COMMUNITY_URL, INSTAGRAM_URL, TELEGRAM_URL } from "../../lib/links";
import { SEO_CLUSTERS } from "../../data/seo-clusters";
import { BrandLogo } from "./BrandLogo";
import styles from "./SiteFooter.module.css";

type FooterLinkItem = { label: string; href: string };

const copy = {
  uk: { note: "Менше невідомого. Більше свого.", app: "Завантажити Sweezy", guides: "Гайди", explore: "Сервіси", sweezy: "Sweezy", stepGuides: "Покрокові гайди", cantons: "Гіди по кантонах", community: "Спільнота", partners: "Для бізнесу та партнерів", editorial: "Редакційні стандарти", team: "Команда Sweezy", made: "Створено у Швейцарії", top: "Нагору", navigation: "Навігація сайтом", legal: "Юридична інформація", deletion: "Видалити акаунт" },
  en: { note: "Less unfamiliar. More like home.", app: "Get Sweezy", guides: "Guides", explore: "Explore", sweezy: "Sweezy", stepGuides: "Countries", cantons: "Cantonal guides", community: "Community", partners: "For businesses and partners", editorial: "Editorial standards", team: "The Sweezy team", made: "Made in Switzerland", top: "Back to top", navigation: "Site navigation", legal: "Legal information", deletion: "Delete account" },
  de: { note: "Weniger fremd. Mehr zu Hause.", app: "Sweezy laden", guides: "Ratgeber", explore: "Entdecken", sweezy: "Sweezy", stepGuides: "Länder", cantons: "Kantonale Ratgeber", community: "Community", partners: "Für Unternehmen und Partner", editorial: "Redaktionelle Standards", team: "Das Sweezy-Team", made: "In der Schweiz gemacht", top: "Nach oben", navigation: "Seitennavigation", legal: "Rechtliche Informationen", deletion: "Konto löschen" },
} satisfies Record<Locale, Record<string, string>>;

const EXPLORE: Record<Locale, FooterLinkItem[]> = {
  uk: [
    { label: "Інструменти", href: "/uk/tools" },
    { label: "Афіша подій", href: "/uk/events" },
    { label: "Українські послуги", href: "/uk/services" },
    { label: "Робота у Швейцарії", href: "/uk/jobs" },
    { label: "Красиві місця", href: "/uk/places" },
    { label: "Блог", href: "/uk/blog" },
  ],
  en: [
    { label: "Beautiful places", href: "/en/places" },
    { label: "Trip planning", href: "/en/planning" },
    { label: "Swiss wish list", href: "/en/swiss-bucket-list" },
    { label: "Jobs", href: "/en/jobs" },
    { label: "Free PDF guides", href: "/en/resources" },
    { label: "Journal", href: "/en/blog" },
  ],
  de: [
    { label: "Schöne Orte", href: "/de/places" },
    { label: "Reiseplanung", href: "/de/planning" },
    { label: "Schweizer Wunschliste", href: "/de/swiss-bucket-list" },
    { label: "Jobs", href: "/de/jobs" },
    { label: "Kostenlose PDFs", href: "/de/resources" },
    { label: "Journal", href: "/de/blog" },
  ],
};

function FooterLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (href.startsWith("http") || href.startsWith("mailto:")) {
    const external = href.startsWith("http");
    return <a href={href} className={className} target={external ? "_blank" : undefined} rel={external ? "noreferrer noopener" : undefined} data-placement="footer">{children}</a>;
  }
  return <Link href={href} className={className}>{children}</Link>;
}

export function SiteFooter({ year }: { year: number }) {
  const { locale: preferredLocale } = useLocale();
  const segment = usePathname()?.split("/")[1];
  const locale: Locale = segment === "uk" || segment === "en" || segment === "de" ? segment : preferredLocale;
  const c = copy[locale];
  const t = translations[locale].footer as Record<string, string>;
  const home = `/${locale}`;
  const first: FooterLinkItem = locale === "uk" ? { label: c.stepGuides, href: "/uk/guide" } : { label: c.stepGuides, href: `${home}/countries` };
  const columns = [
    { title: c.guides, links: [
      first,
      { label: c.cantons, href: `${home}/guides` },
      ...SEO_CLUSTERS[locale].filter(cluster => !["places", "community", "dach", "services"].includes(cluster.key) && cluster.href !== `${home}/guides`).slice(0, 4).map(cluster => ({ label: cluster.title, href: cluster.href })),
    ] },
    { title: c.explore, links: EXPLORE[locale] },
    { title: c.sweezy, links: [
      { label: c.community, href: `${home}/community` },
      { label: c.partners, href: `${home}/partners` },
      { label: t.support, href: "/support" },
      { label: t.faqLink, href: `${home}#faq` },
      { label: c.editorial, href: `${home}/editorial` },
      { label: c.team, href: `${home}/authors/sweezy-team` },
    ] },
  ];

  return <footer id="site-footer" className={styles.footer}>
    <div className={styles.shell}>
      <div className={styles.directory}>
        <div className={styles.brandColumn}>
          <Link href={home} className={styles.brand}><BrandLogo variant="mark" className={styles.logo} /><span>Sweezy</span></Link>
          <p>{c.note}</p>
          <FooterLink href={APP_STORE_URL} className={styles.appLink}>{c.app}</FooterLink>
          <div className={styles.socials}>
            <FooterLink href={INSTAGRAM_URL} className={styles.social}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg><span className={styles.srOnly}>Instagram</span>
            </FooterLink>
            <FooterLink href={TELEGRAM_URL} className={styles.social}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 10 17-6-3 16-6-5-3 3v-6l8-5-10 5-3-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg><span className={styles.srOnly}>Telegram</span>
            </FooterLink>
            <FooterLink href={FACEBOOK_COMMUNITY_URL} className={styles.social}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 21v-8h3l.5-4H14V7c0-1 .3-2 2-2h2V2h-3c-3 0-5 2-5 5v2H7v4h3v8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg><span className={styles.srOnly}>Facebook</span>
            </FooterLink>
            <FooterLink href="mailto:support@sweezy.world" className={styles.email}>support@sweezy.world</FooterLink>
          </div>
        </div>
        <nav className={styles.navigation} aria-label={c.navigation}>
          {columns.map(column => <div key={column.title} className={styles.column}>
            <h3>{column.title}</h3><ul>{column.links.map(link => <li key={link.href}><FooterLink href={link.href}>{link.label}</FooterLink></li>)}</ul>
          </div>)}
        </nav>
      </div>

      <div className={styles.bottom}>
        <p>© {year} Sweezy. {t.copyright}</p>
        <p className={styles.made}><span className={styles.swissCross} aria-hidden="true" />{c.made} · <FooterLink href="https://www.aiinsider.it.com">AI Insider</FooterLink></p>
        <nav aria-label={c.legal}><Link href="/privacy">{t.privacy}</Link><Link href="/terms">{t.terms}</Link><Link href="/cookies">{t.cookies}</Link><Link href="/delete-account">{c.deletion}</Link><a href="#" className={styles.backTop}>{c.top} ↑</a></nav>
      </div>
    </div>
  </footer>;
}
