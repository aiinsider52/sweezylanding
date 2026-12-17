/**
 * Earned-income allowance for Bürgergeld (§ 11b Abs. 2 und 3 SGB II), as published on
 * gesetze-im-internet.de/sgb_2/__11b.html (checked 17.12.2026).
 */

export const FREIBETRAG_CHECKED_AT = "2026-12-17";
export const SGB2_11B_URL = "https://www.gesetze-im-internet.de/sgb_2/__11b.html";

export type FreibetragStep = { label: string; from: number; to: number; rate: number; amount: number };

export type FreibetragResult = {
  gross: number;
  net: number;
  base: number;
  steps: FreibetragStep[];
  total: number;
  countable: number;
  kept: number;
  upperLimit: number;
};

const round2 = (value: number) => Math.round(value * 100) / 100;

export function calculateFreibetrag(grossInput: number, netInput: number, hasMinorChild: boolean): FreibetragResult {
  const gross = Math.max(0, Number.isFinite(grossInput) ? grossInput : 0);
  const net = Math.max(0, Number.isFinite(netInput) ? netInput : 0);
  const upperLimit = hasMinorChild ? 1500 : 1200;

  // Grundfreibetrag: 100 € (never more than the income itself).
  const base = Math.min(gross, 100);
  const bands: Array<[string, number, number, number]> = [
    ["100–520 €", 100, 520, 0.2],
    ["520–1000 €", 520, 1000, 0.3],
    [`1000–${upperLimit} €`, 1000, upperLimit, 0.1],
  ];
  const steps = bands.map(([label, from, to, rate]) => {
    const portion = Math.max(0, Math.min(gross, to) - from);
    return { label, from, to, rate, amount: round2(portion * rate) };
  });

  const total = round2(base + steps.reduce((sum, step) => sum + step.amount, 0));
  const countable = round2(Math.max(0, net - total));
  return { gross, net, base: round2(base), steps, total, countable, kept: round2(Math.min(net, total)), upperLimit };
}

export function formatEuro(value: number) {
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", minimumFractionDigits: 2 }).format(value);
}
