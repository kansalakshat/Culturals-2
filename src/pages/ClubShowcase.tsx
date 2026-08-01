import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { CLUBS, Club } from "../data";
import { advance, arcY, layoutFor, seed } from "../fanCore";
import { cn } from "../utils";

const LOREM =
  "A vibrant part of IIT Bhilai's cultural scene, this club brings students together to learn, create and perform. Explore its events, achievements and the people who make it happen.";

type Member = { name: string; role: string; image: string };

/* Member cards ride an ellipse that spans the screen edge to edge — rising from
   the bottom-left corner, peaking mid-screen, meeting the baseline again at the
   right edge — recycling to the far side when there's room. Same belt on every
   device; card size, arc and speed all scale off the measured width.
   The maths and its tuning knobs live in ../fanCore. */

const Card = ({ m, w }: { m: Member; w: number }) => (
  <div
    className="rounded-2xl overflow-hidden bg-green border border-ink/30 shadow-xl"
    style={{ width: w }}
  >
    <div className="bg-green-d overflow-hidden" style={{ height: Math.round(w * 1.2) }}>
      <img src={m.image} alt={m.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
    </div>
    <div className="py-2 px-2 text-center">
      <div className="text-stone font-semibold uppercase tracking-wide text-[11px] sm:text-[12px] leading-tight">{m.name}</div>
      <div className="text-cream/70 text-[10px] sm:text-[11px] mt-0.5">{m.role}</div>
    </div>
  </div>
);

const FanCore = ({ members }: { members: Member[] }) => {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLDivElement | null)[]>([]);

  // Geometry is measured against the VIEWPORT, not this element — the element
  // lives inside a max-width column, so using its own width would spawn cards at
  // the column edges (i.e. mid-screen on a wide monitor). `offset` is how far
  // this element's centre sits from the viewport centre, so x can be reasoned
  // about in viewport space and converted back at paint time.
  const [{ vw, offset }, setGeom] = useState({ vw: 0, offset: 0 });
  const lay = layoutFor(vw || 1280);

  // ResizeObserver + resize: catches zoom, orientation change, scrollbar
  // appearing, and layout settling after fonts/images load — any of which would
  // leave a one-shot measurement stale.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const measure = () => {
      // clientWidth of <html> is the visible width, excluding any scrollbar.
      const next = document.documentElement.clientWidth;
      const rect = wrap.getBoundingClientRect();
      setGeom((prev) => {
        const off = rect.left + rect.width / 2 - next / 2;
        return prev.vw === next && Math.abs(prev.offset - off) < 0.5
          ? prev
          : { vw: next, offset: off };
      });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    if (reduced || !vw) return;

    const l = layoutFor(vw);
    const xs = seed(l, members.length);
    let raf = 0;
    let prev = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000); // clamp: tab-switch jumps
      prev = now;
      advance(xs, dt, l);

      for (let i = 0; i < xs.length; i++) {
        const node = nodes.current[i];
        if (!node) continue;
        node.style.transform = place(xs[i], l);
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [members, reduced, vw, offset]);

  // Viewport x -> a transform on an element centred in this column.
  const place = (x: number, l: typeof lay) =>
    `translate(calc(-50% + ${(x - offset).toFixed(1)}px), ${(-arcY(x, l)).toFixed(1)}px)`;

  // Reduced motion keeps the same ellipse, just parked: spread across the
  // visible arc instead of drifting.
  const parked = (i: number) =>
    place(
      members.length > 1
        ? -lay.half + (i / (members.length - 1)) * 2 * lay.half
        : 0,
      lay,
    );

  return (
    /* Sits in a max-width column but paints edge to edge: cards deliberately
       overflow it, and html/body clip the horizontal spill. */
    <div
      ref={wrapRef}
      className="relative w-full"
      style={{ height: lay.arc + lay.cardH }}
    >
      {members.map((m, i) => (
        <div
          key={i}
          ref={(el) => { nodes.current[i] = el; }}
          className="absolute bottom-0 left-1/2 will-change-transform"
          style={{ transform: reduced ? parked(i) : "translate(-50%, 0)" }}
        >
          <Card m={m} w={lay.cardW} />
        </div>
      ))}
    </div>
  );
};

/* Reusable showcase used for both /clubs (type=club) and /societies (type=society) */
export const ClubShowcase = ({ type }: { type: "club" | "society" }) => {
  const list = CLUBS.filter((c) => c.type === type);
  const [idx, setIdx] = useState(0);
  // list shrinks when switching club<->society, so a stale idx can point past the
  // end -> undefined club -> crash. Fall back to the first item.
  const active = idx < list.length ? idx : 0;
  const club: Club = list[active];

  const go = (d: number) => setIdx((active + d + list.length) % list.length);

  const events = [
    ...club.upcomingEvents,
    ...club.interIITEvents,
    ...club.merazEvents,
    ...club.otherEvents,
  ].slice(0, 4);

  const feature = club.heroImage || club.coverimage || club.gallery?.[0];
  const feature2 = club.aboutImage || club.gallery?.[1] || feature;

  return (
    <>
      {/* HERO + selector */}
      <section className="pt-28 pb-0">
        <div className="max-w-6xl mx-auto px-6 min-h-[40vh] flex flex-col justify-center">
          <motion.h1
            key={club.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="display text-6xl sm:text-8xl tracking-wide"
          >
            {club.name.toUpperCase()}
          </motion.h1>
          <p className="text-green text-xl sm:text-2xl uppercase tracking-[0.25em] mt-3">
            {club.tagline}
          </p>
        </div>

        {/* selector row */}
        <div className="max-w-6xl mx-auto px-6 mt-10 flex items-center gap-3">
          <button onClick={() => go(-1)} aria-label="Previous"
            className="w-11 h-11 shrink-0 rounded-full bg-maroon text-cream grid place-items-center hover:brightness-110 transition">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 flex gap-2 overflow-x-auto py-1">
            {list.map((c, i) => (
              <button
                key={c.id}
                onClick={() => setIdx(i)}
                className={cn(
                  "px-4 py-2 rounded-full whitespace-nowrap text-sm transition border",
                  i === active
                    ? "bg-green text-cream border-green"
                    : "bg-transparent text-green border-green/40 hover:border-green"
                )}
              >
                {c.name}
              </button>
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Next"
            className="w-11 h-11 shrink-0 rounded-full bg-maroon text-cream grid place-items-center hover:brightness-110 transition">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* quote band */}
      <div className="mt-8 green-texture text-cream text-center py-3 tracking-wide">
        {club.description}
      </div>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="h-[340px] rounded-[999px_999px_24px_24px] overflow-hidden bg-stone">
          <img src={feature} alt={club.name} className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="display text-5xl text-green mb-6">About our Club</h2>
          <p className="text-ink/75 text-lg leading-relaxed">{club.about || LOREM}</p>
        </div>
      </section>

      {/* feature image + logo */}
      <section className="max-w-6xl mx-auto px-6 pb-10 grid md:grid-cols-[0.6fr_1.4fr] gap-8 items-center">
        <div className="w-40 h-40 mx-auto rounded-full bg-cream border-2 border-green/30 grid place-items-center overflow-hidden shadow">
          <img src={club.logo} alt={`${club.name} logo`} className="w-[70%] h-[70%] object-contain" />
        </div>
        <div className="h-[300px] rounded-[24px_999px_999px_24px] overflow-hidden bg-stone">
          <img src={feature2} alt="" className="w-full h-full object-cover" />
        </div>
      </section>

      {/* EVENTS TIMELINE */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div className="h-[320px] rounded-[999px_24px_24px_999px] overflow-hidden bg-stone order-2 md:order-1">
          <img src={club.gallery?.[2] || feature} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="order-1 md:order-2">
          <h2 className="display text-5xl text-green mb-6">Events Timeline</h2>
          <ul className="space-y-3 text-ink/80 text-lg">
            {(events.length ? events : [{ title: "More coming soon" }]).map((e, i) => (
              <li key={i} className="flex items-start gap-3">
                <ArrowRight className="w-5 h-5 text-maroon mt-1 shrink-0" />
                <span>{e.title}</span>
              </li>
            ))}
          </ul>
          <button className="btn-maroon mt-8">Get Notified</button>
        </div>
      </section>

      {/* OUR CORE — cards ride a screen-wide ellipse. No overflow-hidden here:
          the belt deliberately spills past this column to reach the screen
          edges, and html/body already clip the horizontal overflow. */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="display text-6xl text-green text-center mb-20">OUR CORE</h2>
        <FanCore members={club.clubMembers} />
      </section>
    </>
  );
};
