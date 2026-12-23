import type { CSSProperties } from "react";
import styles from "./season.module.css";

type Flake = { left: string; top: string; size: number; opacity: number };
type Layer = { duration: number; delay: number; flakes: Flake[] };

function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

/**
 * Three depths of snow, each as two copies of one layer half a cycle apart, so the screen is
 * always covered. Deterministic, so server and client render the same flakes.
 */
function layers(scale: number, seed: number): Layer[] {
  const tiers = [
    { duration: 26, count: 40, size: 2.4, opacity: 0.5 },
    { duration: 17, count: 24, size: 3.6, opacity: 0.72 },
    { duration: 12, count: 10, size: 5.2, opacity: 0.88 },
  ];
  return tiers.flatMap((tier, index) =>
    [0, 1].map((copy) => {
      const next = random(seed + index * 31 + copy * 7);
      return {
        duration: tier.duration,
        delay: -(tier.duration / 2) * copy - tier.duration * 0.25,
        flakes: Array.from({ length: Math.round(tier.count * scale) }, () => ({
          left: `${(next() * 100).toFixed(1)}%`,
          top: `${(next() * 100).toFixed(1)}%`,
          size: Number((tier.size * (0.7 + next() * 0.6)).toFixed(1)),
          opacity: Number((tier.opacity * (0.7 + next() * 0.3)).toFixed(2)),
        })),
      };
    }),
  );
}

const DENSE = layers(1, 211);
const SPARSE = layers(0.45, 503);

/** Falling snow over a dark surface. Hidden outside the festive season; still with Reduce Motion. */
export function FestiveSnow({ sparse = false, className }: { sparse?: boolean; className?: string }) {
  const data = sparse ? SPARSE : DENSE;
  return (
    <div className={[styles.snow, styles.gate, className].filter(Boolean).join(" ")} aria-hidden="true">
      {data.map((layer, index) => (
        <div key={index} className={styles.snowLayer} style={{ animationDuration: `${layer.duration}s`, animationDelay: `${layer.delay}s` }}>
          {layer.flakes.map((flake, flakeIndex) => {
            const style: CSSProperties = { left: flake.left, top: flake.top, width: flake.size, height: flake.size, opacity: flake.opacity };
            return <span key={flakeIndex} className={styles.flake} style={style} />;
          })}
        </div>
      ))}
    </div>
  );
}
