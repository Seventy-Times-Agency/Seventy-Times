import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createStreamPacer } from "./streamPacer";

let now = 0;
let queue: Array<(t: number) => void> = [];

beforeEach(() => {
  now = 0;
  queue = [];
  vi.stubGlobal("requestAnimationFrame", (cb: (t: number) => void) => {
    queue.push(cb);
    return queue.length;
  });
  vi.stubGlobal("cancelAnimationFrame", () => {
    queue = [];
  });
});

afterEach(() => vi.unstubAllGlobals());

function frames(n: number) {
  for (let i = 0; i < n; i++) {
    now += 16;
    const run = queue;
    queue = [];
    run.forEach((cb) => cb(now));
  }
}

describe("createStreamPacer", () => {
  it("reveals a burst gradually, not at once", () => {
    const seen: string[] = [];
    const pacer = createStreamPacer((v) => seen.push(v));
    pacer.push("x".repeat(120));
    frames(1);
    expect(seen.at(-1)!.length).toBeLessThan(20);
    frames(200);
    expect(seen.at(-1)).toBe("x".repeat(120));
    // Every frame grows the text, never shrinks it.
    for (let i = 1; i < seen.length; i++) expect(seen[i].length).toBeGreaterThanOrEqual(seen[i - 1].length);
  });

  it("drain resolves once everything is shown", async () => {
    let last = "";
    const pacer = createStreamPacer((v) => (last = v));
    pacer.push("hello world");
    const done = pacer.drain();
    frames(100);
    await done;
    expect(last).toBe("hello world");
  });

  it("instant mode skips the animation", () => {
    let last = "";
    const pacer = createStreamPacer((v) => (last = v), true);
    pacer.push("abc");
    expect(last).toBe("abc");
  });
});
