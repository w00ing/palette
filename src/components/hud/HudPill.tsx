import styles from "./hud-pill.module.css";

type CssVars = Record<`--${string}`, string>;
type CssVarStyle = React.CSSProperties & CssVars;

function buildHeights(n: number, maxH: number, minH: number) {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const t = n <= 1 ? 0 : i / (n - 1);
    const s = Math.sin(Math.PI * t); // 0..1..0
    const v = Math.pow(s, 1.8);
    out.push(Math.round(minH + v * (maxH - minH)));
  }
  return out;
}

export function HudPill({ mode }: { mode: "listening" | "processing" }) {
  const n = 29;
  const barW = 2;
  const gap = 3;
  const waveW = n * barW + (n - 1) * gap;
  const heights = buildHeights(n, 44, 6);

  const processingStyle: CssVarStyle = {
    "--hud-wave-rgb": "var(--hud-wave-processing-rgb)",
    "--hud-wave-sweep-rgb": "var(--hud-wave-processing-sweep-rgb)",
  };

  return (
    <div
      data-mode={mode}
      className={[
        styles.pill,
        "relative mx-auto w-[196px] h-[64px] rounded-2xl border border-border/60 px-2 py-2",
      ].join(" ")}
      style={mode === "processing" ? processingStyle : undefined}
    >
      <div className={[styles.wave, "flex h-full w-full items-center justify-center"].join(" ")}>
        <div
          className="flex items-center justify-center"
          style={{ width: `${waveW}px`, gap: `${gap}px` }}
        >
          {heights.map((h, i) => (
            <span
              key={i}
              className={styles.bar}
              style={
                {
                  width: `${barW}px`,
                  height: `${h}px`,
                  "--d": `${(i * 34) % 420}ms`,
                } as CssVarStyle
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

