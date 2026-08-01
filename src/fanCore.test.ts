/* Run: npx tsx src/fanCore.test.ts
   Guards the rules that aren't obvious by reading: cards only respawn into a
   clear lane, and the geometry stays sane at every width from phone to
   ultrawide — there are no breakpoints, so every width must work. */
import assert from "node:assert/strict";
import {
  advance, arcY, cardHeight, cardWidth, LAP_SECONDS, layoutFor, seed, spacingFor,
} from "./fanCore";

// 320 = smallest phone still worth supporting; 3440 = ultrawide.
const WIDTHS = [320, 360, 414, 480, 640, 768, 1024, 1280, 1440, 1920, 2560, 3440];
const DT = 1 / 60;

// 1. Crowded case at every width: nothing on screen may sit closer than slot.
for (const w of WIDTHS) {
  const l = layoutFor(w);
  const xs = seed(l, 20);
  let worst = Infinity;
  for (let f = 0; f < 60 * 90; f++) {
    advance(xs, DT, l);
    const on = xs.filter((x) => x > l.entry && x < l.exit).sort((p, q) => p - q);
    for (let i = 1; i < on.length; i++) worst = Math.min(worst, on[i] - on[i - 1]);
  }
  // epsilon: worst is a sum of float steps, so it lands a hair under slot
  assert.ok(worst >= l.slot - 1e-6, `w=${w}: got ${worst.toFixed(3)}px apart, min ${l.slot}`);
}

// 2. A card with no room waits off-screen instead of teleporting into a full lane.
{
  const l = layoutFor(1280);
  const xs = [l.entry + 10, l.exit + 1];
  advance(xs, DT, l);
  assert.equal(xs[1], l.exit, "should have parked off-screen");
}

// 3. With room, it does respawn on the far side.
{
  const l = layoutFor(1280);
  const xs = [l.entry + l.slot + 50, l.exit + 1];
  advance(xs, DT, l);
  assert.equal(xs[1], l.entry, "should have respawned on the far side");
}

// 4. Ellipse: apex at centre, meets the baseline at both edges, no NaN outside.
for (const w of WIDTHS) {
  const l = layoutFor(w);
  assert.equal(arcY(0, l), l.arc, `w=${w}: apex should equal arc`);
  assert.equal(arcY(-l.half, l), 0, `w=${w}: left edge should meet the baseline`);
  assert.equal(arcY(l.half, l), 0, `w=${w}: right edge should meet the baseline`);
  assert.equal(arcY(l.exit, l), 0, `w=${w}: clamped off-screen, not NaN`);
  assert.ok(arcY(l.half / 2, l) > 0, `w=${w}: should be airborne mid-screen`);
}
assert.ok(Number.isFinite(arcY(10, layoutFor(0))), "zero width must not divide by zero");

// 5. Fits on screen: a card plus its arc must not overflow the container, and a
//    card must never be wider than the screen it's on.
for (const w of WIDTHS) {
  const l = layoutFor(w);
  assert.ok(l.cardW <= w * 0.45, `w=${w}: card ${l.cardW}px hogs the screen`);
  assert.ok(l.cardW >= 100, `w=${w}: card ${l.cardW}px too small to read`);
  assert.equal(l.cardH, cardHeight(cardWidth(w)), `w=${w}: card height out of sync`);
  assert.ok(l.arc + l.cardH < 700, `w=${w}: strip ${l.arc + l.cardH}px too tall`);
}

// 6. Responsive invariants: constant lap time, spacing never below slot, and a
//    handful of members spreads out rather than bunching.
for (const w of WIDTHS) {
  const l = layoutFor(w);
  const lap = (l.exit - l.entry) / l.speed;
  assert.ok(Math.abs(lap - LAP_SECONDS) < 1e-9, `w=${w}: lap took ${lap}s`);
  for (const n of [1, 4, 7, 10, 20, 40]) {
    assert.ok(spacingFor(l, n) >= l.slot, `w=${w}, n=${n}: spacing under slot`);
  }
  assert.ok(seed(l, 7).length === 7, `w=${w}: seed should place every member`);
}

console.log(`fanCore: all checks passed (${WIDTHS.length} widths, 320 -> 3440)`);
