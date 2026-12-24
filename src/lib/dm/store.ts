/**
 * Memory of Vanessa's Instagram / Messenger conversations.
 *
 * Every webhook can land on a different server instance, so the state
 * lives in Redis (the same Upstash / Vercel KV as the rate limiter).
 * Without Redis she does not answer DMs at all: she could not tell a
 * repeated webhook from a new message or notice that a person took over.
 */
import { readRedisConfig, redisPipeline } from "@/lib/redis";

export type DmStore = {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, ttlMs: number): Promise<void>;
  /** Create the key only if absent. True when this call created it. */
  setIfAbsent(key: string, value: string, ttlMs: number): Promise<boolean>;
  del(key: string): Promise<void>;
  /** Fixed-window counter; returns the count after this hit. */
  incr(key: string, ttlMs: number): Promise<number>;
  /** Append to a list, keeping the last `max` items. */
  append(key: string, value: string, max: number, ttlMs: number): Promise<void>;
  /** Put items (oldest first) before everything already in the list. */
  prepend(key: string, values: string[], ttlMs: number): Promise<void>;
  list(key: string): Promise<string[]>;
  /** Remove one exact item from a list. */
  remove(key: string, value: string): Promise<void>;
};

const TIMEOUT_MS = 3000;

/** Null when no Redis is configured. */
export function getDmStore(): DmStore | null {
  const config = readRedisConfig();
  if (!config) return null;
  const run = (...commands: string[][]) =>
    redisPipeline(config, commands, TIMEOUT_MS);
  return {
    async get(key) {
      const [v] = await run(["GET", key]);
      return typeof v === "string" ? v : null;
    },
    async set(key, value, ttlMs) {
      await run(["SET", key, value, "PX", String(ttlMs)]);
    },
    async setIfAbsent(key, value, ttlMs) {
      const [v] = await run(["SET", key, value, "NX", "PX", String(ttlMs)]);
      return v === "OK";
    },
    async del(key) {
      await run(["DEL", key]);
    },
    async incr(key, ttlMs) {
      const [n] = await run(
        ["INCR", key],
        ["PEXPIRE", key, String(ttlMs), "NX"],
      );
      return Number(n);
    },
    async append(key, value, max, ttlMs) {
      await run(
        ["RPUSH", key, value],
        ["LTRIM", key, String(-max), "-1"],
        ["PEXPIRE", key, String(ttlMs)],
      );
    },
    async prepend(key, values, ttlMs) {
      if (values.length === 0) return;
      await run(
        ["LPUSH", key, ...[...values].reverse()],
        ["PEXPIRE", key, String(ttlMs)],
      );
    },
    async list(key) {
      const [v] = await run(["LRANGE", key, "0", "-1"]);
      return Array.isArray(v) ? v.map(String) : [];
    },
    async remove(key, value) {
      await run(["LREM", key, "0", value]);
    },
  };
}
