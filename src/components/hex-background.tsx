// components/hex-background.tsx

const HEX_RADIUS = 32;
const HEX_WIDTH = HEX_RADIUS * Math.sqrt(3); // ~55.4256
const ROW_HEIGHT = HEX_RADIUS * 1.5; // 48
const PATTERN_HEIGHT = HEX_RADIUS * 3; // 96

const ACCENT_CELLS = [
  { row: 0, col: 2, opacity: 0.95, delay: "0s" },
  { row: 0, col: 6, opacity: 0.85, delay: "1.2s" },
  { row: 0, col: 11, opacity: 0.9, delay: "0.6s" },
  { row: 0, col: 16, opacity: 0.8, delay: "2.1s" },
  { row: 0, col: 21, opacity: 0.9, delay: "1.5s" },
  { row: 1, col: 4, opacity: 0.85, delay: "0.9s" },
  { row: 1, col: 9, opacity: 0.9, delay: "2.4s" },
  { row: 1, col: 14, opacity: 0.8, delay: "0.4s" },
  { row: 1, col: 19, opacity: 0.85, delay: "1.8s" },
  { row: 1, col: 24, opacity: 0.75, delay: "2.7s" },
  { row: 2, col: 1, opacity: 0.65, delay: "1.4s" },
  { row: 2, col: 7, opacity: 0.7, delay: "0.3s" },
  { row: 2, col: 13, opacity: 0.75, delay: "2.0s" },
  { row: 2, col: 18, opacity: 0.65, delay: "1.1s" },
  { row: 3, col: 3, opacity: 0.45, delay: "2.5s" },
  { row: 3, col: 10, opacity: 0.5, delay: "0.8s" },
  { row: 3, col: 15, opacity: 0.45, delay: "1.9s" },
  { row: 4, col: 5, opacity: 0.25, delay: "1.3s" },
  { row: 4, col: 12, opacity: 0.28, delay: "2.2s" },
  { row: 5, col: 8, opacity: 0.14, delay: "0.7s" },
];

function getHexPoints(row: number, col: number, radius = 30.2) {
  const cx = (col + (row % 2 === 0 ? 0.5 : 0)) * HEX_WIDTH;
  const cy = HEX_RADIUS + row * ROW_HEIGHT;
  const dx = (radius * Math.sqrt(3)) / 2;
  const dy = radius / 2;

  return [
    `${cx.toFixed(2)},${(cy - radius).toFixed(2)}`,
    `${(cx + dx).toFixed(2)},${(cy - dy).toFixed(2)}`,
    `${(cx + dx).toFixed(2)},${(cy + dy).toFixed(2)}`,
    `${cx.toFixed(2)},${(cy + radius).toFixed(2)}`,
    `${(cx - dx).toFixed(2)},${(cy + dy).toFixed(2)}`,
    `${(cx - dx).toFixed(2)},${(cy - dy).toFixed(2)}`,
  ].join(" ");
}

export function HexBackground() {
  const halfW = HEX_WIDTH / 2;
  const tilePath = `M 0 16 L ${halfW.toFixed(3)} 0 L ${HEX_WIDTH.toFixed(3)} 16 L ${HEX_WIDTH.toFixed(3)} 48 L ${halfW.toFixed(3)} 64 L 0 48 Z M ${halfW.toFixed(3)} 64 L ${halfW.toFixed(3)} 96`;

  return (
    <div className="hex-background" aria-hidden="true">
      {/* Top yellow ambient illumination */}
      <div className="hex-glow hex-glow-top-center" />
      <div className="hex-glow hex-glow-top-right" />

      {/* Honeycomb grid + glowing top cells */}
      <svg className="hex-grid-svg" width="100%" height="100%" fill="none">
        <defs>
          {/* Seamless white honeycomb pattern used as a mask */}
          <pattern
            id="hex-honeycomb"
            width={HEX_WIDTH}
            height={PATTERN_HEIGHT}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={tilePath}
              stroke="#ffffff"
              strokeWidth="1.1"
              fill="none"
            />
          </pattern>

          <mask id="hex-pattern-mask">
            <rect width="100%" height="100%" fill="url(#hex-honeycomb)" />
          </mask>

          {/* Full-viewport gradient: lighter bright yellow at top -> fades down */}
          <linearGradient id="hex-vertical-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--hex-top, #FEF9C3)" stopOpacity="0.62" />
            <stop offset="22%" stopColor="var(--hex-mid, #FACC15)" stopOpacity="0.42" />
            <stop offset="55%" stopColor="var(--hex-low, #CA8A04)" stopOpacity="0.18" />
            <stop offset="85%" stopColor="var(--hex-low, #854D0E)" stopOpacity="0.05" />
            <stop offset="100%" stopColor="var(--hex-low, #713F12)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Full-screen honeycomb lines colored & faded top-to-bottom */}
        <rect
          width="100%"
          height="100%"
          fill="url(#hex-vertical-gradient)"
          mask="url(#hex-pattern-mask)"
        />

        {/* Individually glowing top cells */}
        <g>
          {ACCENT_CELLS.map((cell) => (
            <g
              key={`${cell.row}-${cell.col}`}
              style={{ opacity: cell.opacity }}
            >
              <polygon
                points={getHexPoints(cell.row, cell.col)}
                className="hex-cell-accent"
                style={{ animationDelay: cell.delay }}
              />
            </g>
          ))}
        </g>
      </svg>

      {/* Bottom & edge fade */}
      <div className="hex-vignette" />
    </div>
  );
}