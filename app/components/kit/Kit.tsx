import Link from "next/link";
import type { ReactNode } from "react";
import k from "./kit.module.css";

/** The kit's class names, for pages that compose their own markup. */
export const kit = k;

export type TitleParts = string | readonly [string, string];

/**
 * Split an existing title into a plain first line and a lime-marked second line,
 * the way the home page sets its headings ("Оберіть" / "свою країну").
 * Short titles keep one word on the first line; longer ones split near the middle.
 */
export function splitTitle(title: string): [string, string] {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return [title, ""];
  const cut = Math.max(1, Math.floor(words.length / 2));
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

function parts(title: TitleParts): readonly [string, string] {
  return typeof title === "string" ? splitTitle(title) : title;
}

/** Heavy uppercase heading with the second line on a lime marker. */
export function DisplayTitle({ title, id, as: Tag = "h2", size = "section", className }: {
  title: TitleParts; id?: string; as?: "h1" | "h2" | "h3"; size?: "page" | "section"; className?: string;
}) {
  const [first, second] = parts(title);
  const cls = [size === "page" ? k.display : k.displaySection, className].filter(Boolean).join(" ");
  return <Tag id={id} className={cls}>{first}{second ? <>{" "}<br /><span className={k.mark}>{second}</span></> : null}</Tag>;
}

/** Page opening: kicker, h1, sub, actions, optional aside (photo, stats, card). */
export function PageHead({ kicker, title, sub, actions, aside, id }: {
  kicker?: ReactNode; title: TitleParts; sub?: ReactNode; actions?: ReactNode; aside?: ReactNode; id?: string;
}) {
  return <header className={k.pageHead} data-aside={aside ? "true" : undefined}>
    <div>
      {kicker ? <p className={k.kicker}>{kicker}</p> : null}
      <DisplayTitle title={title} id={id} as="h1" size="page" />
      {sub ? <p className={k.sub}>{sub}</p> : null}
      {actions ? <div className={k.actions}>{actions}</div> : null}
    </div>
    {aside ?? null}
  </header>;
}

/** Section heading row: kicker + display title (+ sub) on the left, an "all" link on the right. */
export function SectionHead({ kicker, title, sub, id, more }: {
  kicker?: ReactNode; title: TitleParts; sub?: ReactNode; id?: string; more?: { href: string; label: string };
}) {
  return <div className={k.sectionHead}>
    <div>
      {kicker ? <p className={k.kicker}>{kicker}</p> : null}
      <DisplayTitle title={title} id={id} />
      {sub ? <p className={k.sub}>{sub}</p> : null}
    </div>
    {more ? <Link href={more.href} className={k.more}>{more.label} <span aria-hidden="true">→</span></Link> : null}
  </div>;
}

export function Chevron({ className }: { className?: string }) {
  return <svg className={className ?? k.chevron} viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function ArrowUpRight() {
  return <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

/** One hairline row with a soft square icon, a title, a muted line and a chevron. */
export function Row({ href, icon, title, text, external }: {
  href: string; icon?: ReactNode; title: ReactNode; text?: ReactNode; external?: boolean;
}) {
  const body = <>
    {icon ? <span className={k.rowIcon} aria-hidden="true">{icon}</span> : null}
    <span className={k.rowText}><strong>{title}</strong>{text ? <small>{text}</small> : null}</span>
    <Chevron />
  </>;
  return external
    ? <a href={href} className={k.row} target="_blank" rel="noreferrer noopener">{body}</a>
    : <Link href={href} className={k.row}>{body}</Link>;
}

/** Tile with an icon (or index) top-left, an arrow top-right, a title and a line of text. */
export function Tile({ href, icon, index, title, text, tone = "soft", external, children }: {
  href?: string; icon?: ReactNode; index?: string; title: ReactNode; text?: ReactNode; tone?: "soft" | "dark"; external?: boolean; children?: ReactNode;
}) {
  const body = <>
    <span className={k.tileTop}>
      {icon ? <span className={k.tileIcon} aria-hidden="true">{icon}</span> : index ? <span className={k.tileIndex}>{index}</span> : <span />}
      {href ? <span className={k.tileArrow} aria-hidden="true"><ArrowUpRight /></span> : index && icon ? <span className={k.tileIndex}>{index}</span> : null}
    </span>
    <span className={k.tileTitle}>{title}</span>
    {text ? <span className={k.tileText}>{text}</span> : null}
    {children}
  </>;
  if (!href) return <div className={k.tile} data-tone={tone}>{body}</div>;
  return external
    ? <a href={href} className={k.tile} data-tone={tone} target="_blank" rel="noreferrer noopener">{body}</a>
    : <Link href={href} className={k.tile} data-tone={tone}>{body}</Link>;
}
