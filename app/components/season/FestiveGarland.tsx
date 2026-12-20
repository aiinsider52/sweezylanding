import styles from "./season.module.css";

type Bulb = { left: string; top: number; delay: string };

/** A scalloped string of lights: `scallops` swags, each `depth` px deep, `perScallop` bulbs per swag. */
function strand(scallops: number, depth: number, perScallop: number) {
  const seg = 100 / scallops;
  let d = "M0 1";
  const bulbs: Bulb[] = [];
  for (let i = 0; i < scallops; i += 1) {
    const x0 = i * seg;
    d += ` Q${(x0 + seg / 2).toFixed(2)} ${1 + 2 * depth} ${(x0 + seg).toFixed(2)} 1`;
    for (let k = 1; k <= perScallop; k += 1) {
      const t = k / (perScallop + 1);
      bulbs.push({
        left: `${(x0 + seg * t).toFixed(2)}%`,
        top: Math.round(4 * depth * t * (1 - t)),
        delay: `${((bulbs.length * 0.37) % 2.4).toFixed(2)}s`,
      });
    }
  }
  return { d, bulbs, height: depth + 2 };
}

const WIDE = strand(8, 30, 3);
const NARROW = strand(4, 26, 3);

function Strand({ data, className }: { data: ReturnType<typeof strand>; className: string }) {
  return (
    <div className={`${styles.strand} ${className}`}>
      <svg viewBox={`0 0 100 ${data.height}`} preserveAspectRatio="none" height={data.height} focusable="false">
        <path d={data.d} />
      </svg>
      {data.bulbs.map((bulb) => (
        <span key={bulb.left} className={styles.bulb} style={{ left: bulb.left, top: bulb.top, animationDelay: bulb.delay }} />
      ))}
    </div>
  );
}

/** Hangs under the header capsule in the festive season (hidden by CSS the rest of the year). */
export function FestiveGarland({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className={`${styles.garland} ${styles.gate}`} data-hidden={hidden ? "true" : "false"} aria-hidden="true">
      <Strand data={WIDE} className={styles.wide} />
      <Strand data={NARROW} className={styles.narrow} />
    </div>
  );
}
