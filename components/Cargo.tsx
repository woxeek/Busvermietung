import { site } from "@/site.config";

const m = (mm: number) => (mm / 1000).toFixed(2).replace(".", ",") + " m";

/** Laderaum als einfache 3D-Skizze (Blick durch die Hecktüren) */
export default function Cargo() {
  const { length, width, height } = site.cargo;
  const s = 0.15; // px pro mm
  const W = width * s;
  const H = height * s;
  const D = length * s * 0.42; // Tiefe in Schrägprojektion
  const dx = D * Math.cos((35 * Math.PI) / 180);
  const dy = D * Math.sin((35 * Math.PI) / 180);
  const x0 = 76;
  const y0 = 40 + dy + H; // vorne unten links
  const P = {
    fbl: [x0, y0],
    fbr: [x0 + W, y0],
    ftr: [x0 + W, y0 - H],
    ftl: [x0, y0 - H],
    bbl: [x0 + dx, y0 - dy],
    bbr: [x0 + W + dx, y0 - dy],
    btr: [x0 + W + dx, y0 - dy - H],
    btl: [x0 + dx, y0 - dy - H],
  };
  const pt = (k: keyof typeof P) => P[k].join(",");
  const vbW = x0 + W + dx + 84;
  const vbH = y0 + 64;
  const ang = -35;

  return (
    <svg viewBox={`0 0 ${vbW.toFixed(0)} ${vbH.toFixed(0)}`} className="cargo-svg" role="img" aria-label="Laderaum-Maße">
      {/* Boden */}
      <polygon points={`${pt("fbl")} ${pt("fbr")} ${pt("bbr")} ${pt("bbl")}`} className="c-floor" />
      {/* Rückwand + Seiten */}
      <polygon points={`${pt("bbl")} ${pt("bbr")} ${pt("btr")} ${pt("btl")}`} className="c-back" />
      <polygon points={`${pt("fbr")} ${pt("bbr")} ${pt("btr")} ${pt("ftr")}`} className="c-side" />
      <polygon points={`${pt("ftl")} ${pt("ftr")} ${pt("btr")} ${pt("btl")}`} className="c-top" />
      {/* verdeckte Kanten */}
      <path d={`M${pt("fbl")} L${pt("bbl")} L${pt("bbr")} M${pt("bbl")} L${pt("btl")}`} className="c-hidden" />
      {/* sichtbare Kanten */}
      <path
        d={`M${pt("fbl")} L${pt("fbr")} L${pt("ftr")} L${pt("ftl")} Z M${pt("fbr")} L${pt("bbr")} L${pt("btr")} L${pt("ftr")} M${pt("ftl")} L${pt("btl")} L${pt("btr")}`}
        className="c-edge"
      />

      {/* Breite */}
      <g className="c-dim">
        <path d={`M${x0} ${y0 + 22} H${x0 + W}`} />
        <path d={`M${x0} ${y0 + 15} v14 M${x0 + W} ${y0 + 15} v14`} />
        <text x={x0 + W / 2} y={y0 + 50} textAnchor="middle">{m(width)}</text>
      </g>
      {/* Höhe */}
      <g className="c-dim">
        <path d={`M${x0 - 22} ${y0} V${y0 - H}`} />
        <path d={`M${x0 - 29} ${y0} h14 M${x0 - 29} ${y0 - H} h14`} />
        <text x={x0 - 36} y={y0 - H / 2} textAnchor="middle" transform={`rotate(-90 ${x0 - 36} ${y0 - H / 2})`}>{m(height)}</text>
      </g>
      {/* Länge */}
      <g className="c-dim">
        <path d={`M${x0 + W + 16} ${y0 + 10} l${dx} ${-dy}`} />
        <text
          x={x0 + W + 16 + dx / 2 + 16}
          y={y0 + 10 - dy / 2 + 26}
          textAnchor="middle"
          transform={`rotate(${ang} ${x0 + W + 16 + dx / 2 + 16} ${y0 + 10 - dy / 2 + 26})`}
        >
          {m(length)}
        </text>
      </g>
    </svg>
  );
}
