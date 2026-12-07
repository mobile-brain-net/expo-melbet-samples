import { SAMPLE_KINDS, type SampleCup } from "./types";

/** Fill the next empty cup. The sample walks cloth, soil, grain, oil. */
export function setSampleCup(cups: SampleCup[]): SampleCup[] {
  const index = cups.findIndex((cup) => cup.sample == null);
  if (index < 0) return cups;
  const filled = cups.filter((cup) => cup.sample != null).length;
  const sample = SAMPLE_KINDS[filled % SAMPLE_KINDS.length];
  return cups.map((cup, cupIndex) =>
    cupIndex === index ? { ...cup, sample } : cup,
  );
}
