import type { Landing } from "./types";
import { metaAds } from "./meta-ads";
import { googleAds } from "./google-ads";

export type { Landing, LandingBody, LandingFaq } from "./types";

export const LANDINGS: Landing[] = [metaAds, googleAds];

export function getLanding(parent: string, slug: string): Landing | undefined {
  return LANDINGS.find((l) => l.parent === parent && l.slug === slug);
}

export function landingsFor(parent: string): Landing[] {
  return LANDINGS.filter((l) => l.parent === parent);
}
