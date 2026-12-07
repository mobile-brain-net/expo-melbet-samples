import type { SampleKind } from "./types";

const SLOT_WORDS = ["one", "two", "three", "four", "five", "six"] as const;
const COUNT_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six"] as const;

export function sampleCountWords(count: number): string {
  if (count <= 0) return "No cups hold a sample";
  if (count === 1) return "One cup holds a sample";
  const word = COUNT_WORDS[count] ?? String(count);
  return `${word} cups hold a sample`;
}

export function cupLine(slot: number, sample: SampleKind | null): string {
  const name = SLOT_WORDS[slot - 1] ?? String(slot);
  if (sample == null) return `Cup ${name} is empty`;
  return `Cup ${name} holds ${sample}`;
}
