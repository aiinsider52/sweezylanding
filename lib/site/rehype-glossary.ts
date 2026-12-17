import type { FoundTerm } from "./glossary";
import { termPattern } from "./glossary";

type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

const SKIP = new Set(["a", "code", "pre", "h1", "h2", "h3", "h4"]);

/** Links the first mention of each glossary term in the article body to its entry in «Німецькі слова». */
export function rehypeGlossary(terms: FoundTerm[]) {
  return () => (tree: HastNode) => {
    const pending = new Map(terms.map((term) => [term.anchor, { term, pattern: termPattern(term) }]));

    const walk = (node: HastNode) => {
      if (!node.children || pending.size === 0) return;
      const next: HastNode[] = [];
      for (const child of node.children) {
        if (child.type === "element" && child.tagName && SKIP.has(child.tagName)) {
          next.push(child);
          continue;
        }
        if (child.type !== "text" || !child.value) {
          walk(child);
          next.push(child);
          continue;
        }
        let rest = child.value;
        let replaced = true;
        while (replaced && pending.size) {
          replaced = false;
          let best: { anchor: string; index: number; text: string } | null = null;
          for (const [anchor, { pattern }] of Array.from(pending.entries())) {
            const match = pattern.exec(rest);
            if (match && (!best || match.index < best.index)) best = { anchor, index: match.index, text: match[0] };
          }
          if (best) {
            if (best.index > 0) next.push({ type: "text", value: rest.slice(0, best.index) });
            next.push({
              type: "element",
              tagName: "a",
              properties: { href: `#${best.anchor}`, className: ["term"] },
              children: [{ type: "text", value: best.text }],
            });
            rest = rest.slice(best.index + best.text.length);
            pending.delete(best.anchor);
            replaced = true;
          }
        }
        if (rest) next.push({ type: "text", value: rest });
      }
      node.children = next;
    };

    walk(tree);
  };
}
