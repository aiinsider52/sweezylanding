import Link from "next/link";
import styles from "./CorporateHero.module.css";
import { ArrowUpRight, PageHead, kit, type TitleParts } from "./kit/Kit";

type HeroAction = {
  label: string;
  href: string;
  external?: boolean;
  placement?: string;
};

type HeroSignal = {
  label: string;
  value: string;
};

type CorporateHeroProps = {
  eyebrow: string;
  /** A string is split by the kit; a tuple keeps the chosen second line on the lime marker. */
  title: TitleParts;
  description: string;
  panelLabel: string;
  signals: HeroSignal[];
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
};

function Action({ action, primary = false }: { action: HeroAction; primary?: boolean }) {
  const className = primary ? kit.btnDark : kit.btnSoft;
  const content = <>{action.label}<ArrowUpRight /></>;

  if (action.external) {
    return <a className={className} href={action.href} target="_blank" rel="noreferrer noopener" data-placement={action.placement}>{content}</a>;
  }

  return <Link className={className} href={action.href}>{content}</Link>;
}

/**
 * Page opening for the corporate pages (jobs, planning) in the home page's language:
 * kicker, heavy uppercase title with a lime marker line, sub, pills,
 * and the three-step signal list as a dark card on the right.
 */
export function CorporateHero({
  eyebrow,
  title,
  description,
  panelLabel,
  signals,
  primaryAction,
  secondaryAction,
}: CorporateHeroProps) {
  const length = typeof title === "string" ? title.length : title[0].length + title[1].length;

  return (
    <div className={styles.hero} data-long={length > 44 ? "true" : undefined}>
      <PageHead
        kicker={eyebrow}
        title={title}
        sub={description}
        actions={(primaryAction || secondaryAction) ? <>
          {primaryAction ? <Action action={primaryAction} primary /> : null}
          {secondaryAction ? <Action action={secondaryAction} /> : null}
        </> : undefined}
        aside={
          <aside className={styles.panel} aria-label={panelLabel}>
            <p className={styles.panelHead}>
              <span className={styles.statusDot} aria-hidden />
              <span>{panelLabel}</span>
            </p>
            <ol className={styles.signalList}>
              {signals.slice(0, 3).map((signal, index) => (
                <li key={`${signal.label}-${signal.value}`}>
                  <span className={styles.signalIndex}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.signalText}>
                    <small>{signal.label}</small>
                    <strong>{signal.value}</strong>
                  </span>
                </li>
              ))}
            </ol>
          </aside>
        }
      />
    </div>
  );
}
