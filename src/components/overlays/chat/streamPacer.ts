// Smooth reveal of a streamed reply. The server sends text in uneven
// bursts (network chunks, plus the leak guard holding back the tail), so
// painting each burst as it lands makes the bubble jump. The pacer keeps
// what arrived in a buffer and reveals it character by character on
// animation frames, at a steady pace that speeds up when the buffer grows,
// so the reply flows evenly and never falls far behind.

const BASE_CPS = 42; // characters per second with an empty buffer
const CATCH_UP = 3.2; // extra characters per second for every buffered one

export type StreamPacer = {
  /** Append newly received text. */
  push: (text: string) => void;
  /** Swap the whole reply (the leak guard's safe answer). */
  replace: (text: string) => void;
  /** Resolves once everything received so far is on screen. */
  drain: () => Promise<void>;
  /** Stop and forget the current reply. */
  reset: () => void;
};

export function createStreamPacer(
  onFrame: (visible: string) => void,
  instant = false,
): StreamPacer {
  let target = "";
  let shown = 0;
  let carry = 0;
  let raf = 0;
  let last = 0;
  let waiters: Array<() => void> = [];

  const settle = () => {
    const done = waiters;
    waiters = [];
    done.forEach((fn) => fn());
  };

  const tick = (now: number) => {
    const dt = last ? Math.min(now - last, 64) / 1000 : 1 / 60;
    last = now;
    const backlog = target.length - shown;
    carry += (BASE_CPS + backlog * CATCH_UP) * dt;
    const step = Math.floor(carry);
    if (step > 0) {
      carry -= step;
      shown = Math.min(target.length, shown + step);
      // Never stop inside a surrogate pair (emoji): show it whole.
      const code = target.charCodeAt(shown - 1);
      if (code >= 0xd800 && code <= 0xdbff && shown < target.length) shown += 1;
      onFrame(target.slice(0, shown));
    }
    if (shown < target.length) {
      raf = requestAnimationFrame(tick);
    } else {
      raf = 0;
      last = 0;
      settle();
    }
  };

  const kick = () => {
    // A background tab gets no animation frames: show it all at once.
    if (instant || (typeof document !== "undefined" && document.hidden)) {
      shown = target.length;
      onFrame(target);
      settle();
      return;
    }
    if (!raf && shown < target.length) raf = requestAnimationFrame(tick);
  };

  return {
    push(text) {
      target += text;
      kick();
    },
    replace(text) {
      target = text;
      shown = Math.min(shown, text.length);
      onFrame(text.slice(0, shown));
      kick();
    },
    drain() {
      if (shown >= target.length && !raf) return Promise.resolve();
      return new Promise((resolve) => waiters.push(resolve));
    },
    reset() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
      carry = 0;
      target = "";
      shown = 0;
      settle();
    },
  };
}
