import { sampleTheme } from "../sampleTheme";
import type { SampleCup } from "./types";
import { cupLine, sampleCountWords } from "./words";

function escapeSamplePage(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderSamplePage(cups: readonly SampleCup[], filledCount: number): string {
  const rows = cups
    .map((cup) => `<li>${escapeSamplePage(cupLine(cup.slot, cup.sample))}</li>`)
    .join("");

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${sampleTheme.black}; color: ${sampleTheme.white}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { color: ${sampleTheme.yellow}; font-size: 16px; margin: 0; }
  ul { list-style: none; padding: 0; margin: 16px 0 0; }
  li { padding: 12px 0; border-top: 1px solid rgba(255,200,0,0.35); font-size: 18px; font-weight: 700; }
</style>
</head>
<body>
  <h1>The tray</h1>
  <p class="lead">${escapeSamplePage(sampleCountWords(filledCount))}</p>
  <ul>${rows}</ul>
</body>
</html>`;
}
