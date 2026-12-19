export * from "./types";
import type { CaseItem } from "./types";
import { eliteCarMats } from "./elitecarmats";
import { lantana } from "./lantana";
import { pureLoom } from "./pureloom";
import { everwood } from "./everwood";
import { seventyTimes } from "./seventy-times";
import { passengerTransport } from "./passenger-transport";
import { bukovel } from "./bukovel";

// Display/source order. The landing (Cases.tsx) renders the main shelf
// first (flagship → product → own site) and the "early experience
// 2020–2021" shelf separately below it. Convioo (convioo.ts) is off the
// shelf for now: it is our own product, not a client case.
export const CASES: readonly CaseItem[] = [
  eliteCarMats,
  lantana,
  pureLoom,
  everwood,
  seventyTimes,
  passengerTransport,
  bukovel,
];
