"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import styles from "@/components/sections/Cases.module.css";

type Props = {
  /** Number of real slides. */
  count: number;
  /** Renders real slide `index`; `copy` (0-2) tells the looped copies
   *  apart so their keys and layout ids stay unique. */
  renderSlide: (index: number, copy: number) => ReactNode;
  label: string;
  prevLabel: string;
  nextLabel: string;
  /** Slide centred on first paint. */
  initialIndex?: number;
  /** Stops the auto-advance, e.g. while a case is open. */
  paused?: boolean;
};

/** Copies of the slide set; the middle one is "home". */
const COPIES = 3;
/** Auto-advance interval. */
const AUTO_MS = 4500;
/** Quiet time after the last scroll event before the loop re-centres. */
const SETTLE_MS = 140;

/** Side slides shrink and fade with their distance from the centre. */
const SIDE_SCALE = 0.84;
const SIDE_OPACITY = 0.55;

/**
 * Endless horizontal case carousel. The slide set is rendered three times
 * and the view lives in the middle copy: once a scroll settles in an outer
 * copy, the track jumps by one set width (invisible — the copies are
 * identical), so it turns forever in both directions. It also advances on
 * its own every few seconds, pausing on hover, focus, drag, an open case,
 * a hidden tab, while off-screen and for reduced motion.
 *
 * Native scroll + scroll-snap does the swiping (touch, trackpad,
 * shift+wheel); arrows, dots, keyboard and mouse drag drive the same
 * scroll. Scale/opacity are written to the slides directly on every
 * scroll frame (no React state in the loop), so the centre card grows
 * smoothly as it slides in.
 */
export default function CaseCarousel({
  count,
  renderSlide,
  label,
  prevLabel,
  nextLabel,
  initialIndex = 0,
  paused = false,
}: Props) {
  const total = count * COPIES;
  const home = count + initialIndex;

  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(home);
  const activeRef = useRef(home);
  const drag = useRef({ on: false, x: 0, left: 0, moved: false });

  const reducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Scroll offset that centres slide `i` in the track. */
  const offsetFor = (i: number) => {
    const track = trackRef.current;
    const slide = slideRefs.current[i];
    if (!track || !slide) return 0;
    return slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2;
  };

  const goTo = useCallback(
    (i: number, smooth = true) => {
      const track = trackRef.current;
      if (!track) return;
      const target = Math.max(0, Math.min(total - 1, i));
      track.scrollTo({
        left: offsetFor(target),
        behavior: smooth && !reducedMotion() ? "smooth" : "auto",
      });
    },
    [total],
  );

  /** Jump from an outer copy back into the middle one, same picture. */
  const recentre = useCallback(() => {
    const track = trackRef.current;
    const a = slideRefs.current[0];
    const b = slideRefs.current[count];
    if (!track || !a || !b || drag.current.on) return;
    const i = activeRef.current;
    let shift = 0;
    if (i < count) shift = count;
    else if (i >= count * 2) shift = -count;
    if (!shift) return;
    const setWidth = b.offsetLeft - a.offsetLeft;
    const snap = track.style.scrollSnapType;
    track.style.scrollSnapType = "none";
    track.scrollLeft += shift > 0 ? setWidth : -setWidth;
    track.style.scrollSnapType = snap;
    activeRef.current = i + shift;
    setActive(i + shift);
  }, [count]);

  // Paint scale/opacity from the current scroll position.
  const paint = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const centre = track.scrollLeft + track.clientWidth / 2;
    let nearest = 0;
    let best = Infinity;
    slideRefs.current.forEach((slide, i) => {
      if (!slide) return;
      const mid = slide.offsetLeft + slide.offsetWidth / 2;
      const d = (mid - centre) / slide.offsetWidth;
      const k = Math.min(1, Math.abs(d));
      slide.style.transform = `scale(${1 - (1 - SIDE_SCALE) * k})`;
      slide.style.opacity = String(1 - (1 - SIDE_OPACITY) * k);
      if (Math.abs(d) < best) {
        best = Math.abs(d);
        nearest = i;
      }
    });
    if (nearest !== activeRef.current) {
      activeRef.current = nearest;
      setActive(nearest);
    }
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    let settle = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(paint);
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        recentre();
        paint();
      }, SETTLE_MS);
    };
    const onResize = () => {
      goTo(activeRef.current, false);
      onScroll();
    };
    goTo(home, false);
    paint();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [goTo, paint, recentre, home]);

  // ── Auto-advance ───────────────────────────────────────────
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || hovered || focused || !visible || reducedMotion()) return;
    const id = window.setInterval(() => {
      if (document.hidden || drag.current.on) return;
      goTo(activeRef.current + 1);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused, hovered, focused, visible, goTo]);

  // ── Mouse drag (touch already swipes natively) ─────────────

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    drag.current = { on: true, x: e.clientX, left: track.scrollLeft, moved: false };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const track = trackRef.current;
    if (!d.on || !track) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      track.setPointerCapture(e.pointerId);
      track.dataset.dragging = "true";
    }
    if (d.moved) track.scrollLeft = d.left - dx;
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const track = trackRef.current;
    if (!d.on || !track) return;
    d.on = false;
    if (!d.moved) return;
    if (track.hasPointerCapture(e.pointerId)) {
      track.releasePointerCapture(e.pointerId);
    }
    delete track.dataset.dragging;
    goTo(activeRef.current);
  };

  // A drag must not count as a click; a click on a side card brings it
  // to the centre instead of opening it.
  const onClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
      return;
    }
    const slide = (e.target as HTMLElement).closest<HTMLElement>("[data-slide]");
    if (!slide) return;
    const i = Number(slide.dataset.slide);
    if (i !== activeRef.current) {
      e.preventDefault();
      e.stopPropagation();
      goTo(i);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(activeRef.current + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(activeRef.current - 1);
    }
  };

  return (
    <div
      ref={rootRef}
      className={styles.carousel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
    >
      <div
        ref={trackRef}
        className={styles.track}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
      >
        {Array.from({ length: total }, (_, i) => (
          <div
            key={i}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            className={styles.slide}
            data-slide={i}
            data-active={i === active ? "true" : undefined}
            role="group"
            aria-roledescription="slide"
            aria-label={`${(i % count) + 1} / ${count}`}
            aria-hidden={Math.floor(i / count) === 1 ? undefined : true}
          >
            {renderSlide(i % count, Math.floor(i / count))}
          </div>
        ))}
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.navBtn}
          onClick={() => goTo(active - 1)}
          aria-label={prevLabel}
        >
          <span aria-hidden="true">←</span>
        </button>

        <div className={styles.dots}>
          {Array.from({ length: count }, (_, i) => {
            const on = i === active % count;
            return (
              <button
                key={i}
                type="button"
                className={styles.dot}
                data-active={on ? "true" : undefined}
                onClick={() => goTo(active - (active % count) + i)}
                aria-label={`${i + 1} / ${count}`}
                aria-current={on ? "true" : undefined}
              />
            );
          })}
        </div>

        <button
          type="button"
          className={styles.navBtn}
          onClick={() => goTo(active + 1)}
          aria-label={nextLabel}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
