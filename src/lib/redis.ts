/**
 * Upstash / Vercel KV over REST. One place for the credentials and the
 * pipeline call; used by the rate limiter and by Vanessa's DM store.
 */
import { fetchWithTimeout } from "./fetchWithTimeout";

export type RedisConfig = { url: string; token: string };

/**
 * Read Redis REST credentials from env. Supports both Upstash's native
 * names and the Vercel KV aliases (Vercel KV is Upstash under the hood
 * and exposes a compatible REST API). Null when neither pair is fully set.
 */
export function readRedisConfig(): RedisConfig | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (url && token) return { url: url.replace(/\/$/, ""), token };
  return null;
}

/**
 * Run several commands in one round-trip and return their results in
 * order. Throws on a transport error or if any command failed.
 */
export async function redisPipeline(
  config: RedisConfig,
  commands: string[][],
  timeoutMs: number,
): Promise<unknown[]> {
  const res = await fetchWithTimeout(`${config.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    timeoutMs,
  });
  if (!res.ok) {
    throw new Error(`Upstash pipeline failed: ${res.status}`);
  }
  // Pipeline responses are an array of { result } | { error } objects.
  const data = (await res.json()) as Array<{
    result?: unknown;
    error?: string;
  }>;
  return data.map((entry) => {
    if (entry.error) throw new Error(`Upstash command error: ${entry.error}`);
    return entry.result;
  });
}
