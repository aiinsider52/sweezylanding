import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { AppleLogo, Info } from "@phosphor-icons/react/dist/ssr";
import { APP_STORE_URL, absoluteUrl } from "../../../../lib/site/config";
import { DisplayTitle, kit, splitTitle, type TitleParts } from "../../../components/kit/Kit";
import styles from "./ui.module.css";

export { kit };
export type { TitleParts };

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function AppStoreButton({
  variant = "dark",
  label = "Завантажити в App Store",
  href = APP_STORE_URL,
  cta,
}: {
  variant?: "dark" | "lime" | "light";
  label?: string;
  href?: string;
  cta?: string;
}) {
  return (
    <a href={href} className={`${styles.appButton} ${styles[variant]}`} data-cta={cta}>
      <AppleLogo size={18} weight="fill" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function ButtonLink({ href, children, variant = "dark" }: { href: string; children: ReactNode; variant?: "dark" | "lime" | "outline" }) {
  return (
    <Link href={href} className={`${styles.button} ${styles[variant]}`}>
      {children}
    </Link>
  );
}

/** Section heading like the home page: optional kicker, heavy uppercase title
 *  with a lime-marked second line, optional "all" pill on the right. */
export function SectionHead({
  title,
  id,
  kicker,
  sub,
  href,
  linkLabel = "Усі",
  as = "h2",
  hardLink = false,
}: {
  title: TitleParts;
  id?: string;
  kicker?: ReactNode;
  sub?: ReactNode;
  href?: string;
  linkLabel?: string;
  as?: "h2" | "h3";
  /** Use a plain anchor for links into the legacy site (separate root layout). */
  hardLink?: boolean;
}) {
  const inner = <>{linkLabel} <span aria-hidden="true">→</span></>;
  const link = href ? (
    hardLink ? <a href={href} className={kit.more}>{inner}</a> : <Link href={href} className={kit.more}>{inner}</Link>
  ) : null;
  return (
    <div className={`${kit.sectionHead} ${styles.sectionHead}`}>
      <div>
        {kicker ? <p className={kit.kicker}>{kicker}</p> : null}
        <DisplayTitle title={title} id={id} as={as} />
        {sub ? <p className={kit.sub}>{sub}</p> : null}
      </div>
      {link}
    </div>
  );
}

export type Crumb = { name: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <nav aria-label="Хлібні крихти" className={styles.crumbs}>
        <ol role="list">
          {items.map((item, index) => (
            <li key={item.href}>
              {index < items.length - 1 ? <Link href={item.href}>{item.name}</Link> : <span aria-current="page">{item.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </>
  );
}

export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

/** Page opening: blue kicker, uppercase h1 with a lime second line, muted lead,
 *  then actions or other extras; optional aside on the right. */
export function PageHero({ kicker, title, lead, children, aside }: { kicker?: ReactNode; title: TitleParts; lead?: ReactNode; children?: ReactNode; aside?: ReactNode }) {
  return (
    <header className={`${kit.pageHead} ${styles.pageHero}`} data-aside={aside ? "true" : undefined}>
      <div className={styles.pageHeroText}>
        {kicker ? <p className={kit.kicker}>{kicker}</p> : null}
        <DisplayTitle title={title} as="h1" size="page" />
        {lead ? <p className={`${kit.sub} ${styles.pageLead}`}>{lead}</p> : null}
        {children ? <div className={styles.pageExtra}>{children}</div> : null}
      </div>
      {aside ?? null}
    </header>
  );
}

/** Splits a CTA title at its dash ("… — у застосунку"), else near the middle. */
function ctaParts(title: string): [string, string] {
  const at = title.indexOf(" — ");
  if (at > 0) return [title.slice(0, at + 2), title.slice(at + 3)];
  return splitTitle(title);
}

/** The dark "in the app" card that closes a page, shaped like the home page's closing card. */
export function AppBand({
  kicker,
  title,
  text,
  children,
  phone = false,
  label,
  compact = false,
}: {
  kicker?: ReactNode;
  title: TitleParts;
  text?: ReactNode;
  children?: ReactNode;
  phone?: boolean;
  label?: string;
  compact?: boolean;
}) {
  const [first, second] = typeof title === "string" ? ctaParts(title) : title;
  return (
    <aside className={`${styles.band} no-print`} data-phone={phone ? "true" : undefined} data-compact={compact ? "true" : undefined} aria-label={label}>
      <div className={styles.bandCopy}>
        {kicker ? <p className={styles.bandKicker}>{kicker}</p> : null}
        <p className={styles.bandTitle}>
          {first}
          {second ? <><br /><span className={kit.mark}>{second}</span></> : null}
        </p>
        {text ? <p className={styles.bandText}>{text}</p> : null}
        {children ? <div className={styles.bandActions}>{children}</div> : null}
      </div>
      {phone ? (
        <div className={styles.bandPhone} aria-hidden="true">
          <Image src="/site/screens/app-home.webp" alt="" fill sizes="240px" />
        </div>
      ) : null}
    </aside>
  );
}

export function Disclaimer({ children }: { children?: ReactNode }) {
  return (
    <p className={styles.disclaimer}>
      <Info size={18} weight="bold" aria-hidden="true" />
      <span>{children ?? "Орієнтовний розрахунок, не юридична консультація. Перевіряйте актуальні правила в установі."}</span>
    </p>
  );
}
