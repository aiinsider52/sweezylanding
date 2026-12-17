import Link from "next/link";
import type { ReactNode } from "react";
import { AppleLogo, ArrowRight, Info } from "@phosphor-icons/react/dist/ssr";
import { APP_STORE_URL, absoluteUrl } from "../../../../lib/site/config";
import styles from "./ui.module.css";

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
      <AppleLogo size={20} weight="fill" aria-hidden="true" />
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

export function SectionHead({
  title,
  href,
  linkLabel = "Усі",
  as: Tag = "h2",
  hardLink = false,
}: {
  title: ReactNode;
  href?: string;
  linkLabel?: string;
  as?: "h2" | "h3";
  /** Use a plain anchor for links into the legacy site (separate root layout). */
  hardLink?: boolean;
}) {
  const link = href ? (
    hardLink ? (
      <a href={href} className={styles.sectionLink}>{linkLabel}<ArrowRight size={16} weight="bold" aria-hidden="true" /></a>
    ) : (
      <Link href={href} className={styles.sectionLink}>{linkLabel}<ArrowRight size={16} weight="bold" aria-hidden="true" /></Link>
    )
  ) : null;
  return (
    <div className={styles.sectionHead}>
      <Tag className={styles.sectionTitle}>{title}</Tag>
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

export function PageHero({ kicker, title, lead, children }: { kicker?: ReactNode; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <header className={styles.pageHero}>
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <h1 className={`display ${styles.pageTitle}`}>{title}</h1>
      {lead ? <p className={styles.pageLead}>{lead}</p> : null}
      {children}
    </header>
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
