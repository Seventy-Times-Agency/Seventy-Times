/**
 * When Vanessa answers a DM. The team goes first: during team hours she
 * waits a few minutes for a person to reply, outside them she answers
 * almost at once.
 *
 * DM_TEAM_HOURS  "1-5 09:00-19:00" (days Mon=1..Sun=7, New York time);
 *                "off" = nobody is on duty, e.g. over the holidays.
 */

const TEAM_TZ = "America/New_York";
const DEFAULT_TEAM_HOURS = "1-5 09:00-19:00";

/** Head start for the team during team hours. */
export const TEAM_DELAY_MS = 3 * 60_000;
/** Outside team hours: long enough to collect a message sent in parts. */
export const OFF_HOURS_DELAY_MS = 20_000;
/** Always wait this long after the latest message before answering. */
export const SETTLE_MS = 8_000;

const FORMAT = /^([1-7])-([1-7])\s+(\d{2}):(\d{2})-(\d{2}):(\d{2})$/;
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function isTeamTime(
  now: Date,
  hours: string = process.env.DM_TEAM_HOURS?.trim() || DEFAULT_TEAM_HOURS,
): boolean {
  if (hours.toLowerCase() === "off") return false;
  let m = FORMAT.exec(hours);
  if (!m) {
    console.warn(`[DM] bad DM_TEAM_HOURS="${hours}", using the default`);
    m = FORMAT.exec(DEFAULT_TEAM_HOURS)!;
  }
  const [from, to, h1, m1, h2, m2] = m.slice(1).map(Number);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TEAM_TZ,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)!.value;
  const day = DAYS.indexOf(part("weekday")) + 1;
  const minutes = Number(part("hour")) * 60 + Number(part("minute"));
  const dayOk = from <= to ? day >= from && day <= to : day >= from || day <= to;
  return dayOk && minutes >= h1 * 60 + m1 && minutes < h2 * 60 + m2;
}

/**
 * How long to wait before answering. The wait counts from the first
 * unanswered message, so a client who keeps writing isn't put off forever.
 */
export function replyDelayMs(now: Date, waitingSince: number): number {
  const headStart = isTeamTime(now) ? TEAM_DELAY_MS : OFF_HOURS_DELAY_MS;
  return Math.min(
    TEAM_DELAY_MS,
    Math.max(SETTLE_MS, waitingSince + headStart - now.getTime()),
  );
}
