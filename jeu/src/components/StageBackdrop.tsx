import styles from "./StageBackdrop.module.css";

/** Pseudo-aléatoire déterministe : le rendu est identique au build et à chaque requête. */
function noise(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

interface Spectator {
  x: number;
  y: number;
  scale: number;
}

function audienceRow(count: number, baseY: number, baseScale: number, seed: number): Spectator[] {
  const step = 1200 / count;
  return Array.from({ length: count + 1 }, (_, i) => ({
    x: i * step + (noise(seed + i) - 0.5) * step * 0.5,
    y: baseY + (noise(seed + i * 7) - 0.5) * 10,
    scale: baseScale * (0.88 + noise(seed + i * 3) * 0.24),
  }));
}

const BACK_ROW = audienceRow(30, 150, 0.8, 1);
const FRONT_ROW = audienceRow(20, 205, 1.15, 101);

/** Tête + épaules, ancrées en bas au point (0, 0). */
const SILHOUETTE =
  "M -34 0 C -34 -30 -22 -44 -10 -48 A 17 19 0 1 1 10 -48 C 22 -44 34 -30 34 0 Z";

function Row({ people, className }: { people: Spectator[]; className: string }) {
  return (
    <g className={className}>
      {people.map((p, i) => (
        <path key={i} d={SILHOUETTE} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${p.scale.toFixed(2)})`} />
      ))}
    </g>
  );
}

const BEAMS = [
  { left: "6%", from: "-28deg", to: "-8deg", delay: "0s", hue: "blue" },
  { left: "26%", from: "-14deg", to: "10deg", delay: "-3s", hue: "violet" },
  { left: "74%", from: "14deg", to: "-10deg", delay: "-5s", hue: "violet" },
  { left: "94%", from: "28deg", to: "8deg", delay: "-1.5s", hue: "blue" },
] as const;

export function StageBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.ledWall} />
      <div className={styles.halo} />

      {BEAMS.map((beam) => (
        <div
          key={beam.left}
          className={`${styles.beam} ${beam.hue === "violet" ? styles.beamViolet : ""}`}
          style={
            {
              left: beam.left,
              "--from": beam.from,
              "--to": beam.to,
              animationDelay: beam.delay,
            } as React.CSSProperties
          }
        />
      ))}

      <svg className={styles.floor} viewBox="0 0 1000 300" preserveAspectRatio="xMidYMax meet">
        <defs>
          <radialGradient id="floor-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#1e3a8a" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="500" cy="230" rx="480" ry="110" fill="url(#floor-glow)" />
        <ellipse className={styles.ring} cx="500" cy="230" rx="420" ry="90" />
        <ellipse className={`${styles.ring} ${styles.ringDelay1}`} cx="500" cy="230" rx="320" ry="68" />
        <ellipse className={`${styles.ring} ${styles.ringDelay2}`} cx="500" cy="230" rx="220" ry="46" />
        <ellipse className={styles.ringCore} cx="500" cy="230" rx="120" ry="24" />
      </svg>

      <svg className={styles.audience} viewBox="0 0 1200 210" preserveAspectRatio="xMidYMax slice">
        <Row people={BACK_ROW} className={styles.backRow} />
        <Row people={FRONT_ROW} className={styles.frontRow} />
      </svg>

      <div className={styles.vignette} />
    </div>
  );
}
