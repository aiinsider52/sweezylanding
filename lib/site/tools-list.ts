import type { CountryCode } from "./config";

export type ToolLink = { href: string; title: string; text: string; countries: CountryCode[] };

export const TOOLS: ToolLink[] = [
  {
    href: "/uk/tools/letters",
    title: "Лист німецькою",
    text: "Звільнення, розірвання оренди, відмова від договору, Widerspruch. Заповни поля — отримай текст і PDF.",
    countries: ["CH", "DE", "AT"],
  },
  {
    href: "/uk/tools/holidays",
    title: "Свята й вихідні",
    text: "Офіційні свята за кантоном Швейцарії чи землею Німеччини та Австрії.",
    countries: ["CH", "DE", "AT"],
  },
  {
    href: "/uk/tools/freibetrag",
    title: "Freibetrag Jobcenter",
    text: "Яка частина заробітку не зменшує допомогу (§11b SGB II).",
    countries: ["DE"],
  },
];

export function toolsFor(code: CountryCode) {
  return TOOLS.filter((tool) => tool.countries.includes(code));
}
