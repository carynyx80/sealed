import clsx from "clsx";

/** Tick ring dash pattern: 20 ticks on r14.5, gaps centred on the horizontal (same geometry as brand/gen.py). */
const TICKS = { dasharray: "2.1865 2.3688", offset: "-1.1844" };

/**
 * The Sealed mark: an outer seal ring, a ring of 20 ticks, a solid core and a clearing line that crosses the seal
 * on both sides. Every hidden bid resolves to one uniform price. Lines use currentColor; the core takes `core`
 * (ultramarine on paper by default; pass the periwinkle "#8C97FF" on night surfaces). `spin` slowly rotates the ticks.
 */
export function SealMark({
  size = 28,
  className,
  spin = false,
  title,
  core = "#2E3FE0",
}: { size?: number; className?: string; spin?: boolean; title?: string; core?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={clsx("shrink-0", className)} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="3.5" />
      <g className={spin ? "origin-center animate-ring motion-reduce:animate-none" : undefined} style={{ transformBox: "fill-box" }}>
        <circle cx="32" cy="32" r="14.5" stroke="currentColor" strokeWidth="3.5" strokeDasharray={TICKS.dasharray} strokeDashoffset={TICKS.offset} />
      </g>
      <circle cx="32" cy="32" r="6.5" fill={core} />
      <path d="M0 32H13.75M50.25 32H64" stroke="currentColor" strokeWidth="3.5" />
    </svg>
  );
}
