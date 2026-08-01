/* Motion maths for the revolving "Our Core" strip in ClubShowcase.

   One elliptical belt on every device — phone through ultrawide. Everything
   (card size, arc height, speed, spacing) derives from the measured container
   width, so there are no breakpoints and nothing to keep in sync by hand.
   DOM-free, so the rules can be checked with `npx tsx src/fanCore.test.ts`. */

export const LAP_SECONDS = 40; // one full trip, held constant across widths
export const MIN_GAP = 28; // bare minimum breathing room between two cards

export type Layout = {
  width: number;
  cardW: number;
  cardH: number;
  slot: number; // min centre-to-centre spacing = the "not cluttered" rule
  arc: number; // ellipse semi-minor axis (peak height at mid-screen)
  half: number; // semi-major axis: the ellipse meets the baseline at +/- half
  entry: number; // spawn x, fully off-screen left
  exit: number; // despawn x, fully off-screen right
  speed: number; // px/sec
};

/** Card width for a given screen: small enough to leave room on a phone. */
export const cardWidth = (width: number): number =>
  Math.round(Math.max(104, Math.min(150, width * 0.3)));

/** Photo block is 1.2x the width; the name/role block adds a fixed strip. */
export const cardHeight = (cardW: number): number => Math.round(cardW * 1.2) + 52;

/** Arc height, clamped so it stays a visible curve without eating the page. */
export const arcHeight = (width: number): number =>
  Math.round(Math.max(70, Math.min(200, width * 0.11)));

export const layoutFor = (width: number): Layout => {
  const w = Math.max(1, width);
  const cardW = cardWidth(w);
  const half = w / 2;
  const entry = -(half + cardW);
  const exit = half + cardW;
  return {
    width: w,
    cardW,
    cardH: cardHeight(cardW),
    slot: cardW + MIN_GAP,
    arc: arcHeight(w),
    half,
    entry,
    exit,
    speed: (exit - entry) / LAP_SECONDS,
  };
};

/**
 * Even spacing around the belt. Falls back to `slot` when there are too many
 * members to fit — the extras then queue off-screen instead of overlapping.
 */
export const spacingFor = (l: Layout, n: number): number =>
  n > 0 ? Math.max(l.slot, (l.exit - l.entry) / n) : l.slot;

/** Height of the ellipse at horizontal offset x. Clamps to 0 past the edges. */
export const arcY = (x: number, l: Layout): number => {
  if (l.half <= 0) return 0;
  const r = Math.min(1, Math.abs(x) / l.half);
  return l.arc * Math.sqrt(1 - r * r); // x²/half² + y²/arc² = 1
};

/** Starting positions: evenly spread, first card just entering from the left. */
export const seed = (l: Layout, n: number): number[] => {
  const gap = spacingFor(l, n);
  return Array.from({ length: n }, (_, i) => l.entry + i * gap);
};

/**
 * Advance every card by one frame, recycling any that ran off the right edge
 * back to the left — but only into a gap of at least `slot`. A card with
 * nowhere to go parks just off-screen at `exit` and retries next frame.
 *
 * Precondition: `xs` starts at least `slot` apart (use `seed`). Spacing is only
 * enforced at respawn, so a stacked initial state stays stacked.
 * Mutates and returns `xs`.
 */
export const advance = (xs: number[], dt: number, l: Layout): number[] => {
  for (let i = 0; i < xs.length; i++) {
    xs[i] += l.speed * dt;
    if (xs[i] > l.exit) {
      // ponytail: O(n²) per frame, fine for the <=15 cards a club has.
      const leftmost = Math.min(...xs.filter((_, j) => j !== i));
      xs[i] = leftmost >= l.entry + l.slot ? l.entry : l.exit;
    }
  }
  return xs;
};
