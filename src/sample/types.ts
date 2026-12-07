export const SAMPLE_KINDS = ["cloth", "soil", "grain", "oil"] as const;

export type SampleKind = (typeof SAMPLE_KINDS)[number];

export type SampleCup = {
  slot: number;
  sample: SampleKind | null;
};

export const TRAY_SIZE = 6;

const KIND_SET = new Set<string>(SAMPLE_KINDS);

export function seedSampleCups(): SampleCup[] {
  return Array.from({ length: TRAY_SIZE }, (_, index) => ({
    slot: index + 1,
    sample: index === 0 ? "cloth" : null,
  }));
}

export function parseSampleCups(raw: string): SampleCup[] | null {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!Array.isArray(data) || data.length !== TRAY_SIZE) return null;
  const cups: SampleCup[] = [];
  for (let index = 0; index < data.length; index += 1) {
    const row = data[index];
    if (!row || typeof row !== "object") return null;
    const sample = (row as { sample?: unknown }).sample;
    if (sample == null) {
      cups.push({ slot: index + 1, sample: null });
      continue;
    }
    if (typeof sample !== "string" || !KIND_SET.has(sample)) return null;
    cups.push({ slot: index + 1, sample: sample as SampleKind });
  }
  return cups;
}
