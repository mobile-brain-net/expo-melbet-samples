import type { SampleCup } from "./types";

/** Empty the last cup that still holds a sample. */
export function tipSampleCup(cups: SampleCup[]): SampleCup[] {
  let last = -1;
  cups.forEach((cup, index) => {
    if (cup.sample != null) last = index;
  });
  if (last < 0) return cups;
  return cups.map((cup, index) =>
    index === last ? { ...cup, sample: null } : cup,
  );
}
