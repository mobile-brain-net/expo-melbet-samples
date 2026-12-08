import { Canvas, Path, Skia } from "@shopify/react-native-skia";
import { useMemo } from "react";

import { sampleTheme } from "../sampleTheme";
import type { SampleCup, SampleKind } from "./types";

type Ink = {
  path: ReturnType<ReturnType<typeof Skia.PathBuilder.Make>["build"]>;
  color: string;
  opacity?: number;
  style?: "fill" | "stroke";
  strokeWidth?: number;
};

const FILLS: Record<SampleKind, string> = {
  cloth: "#E4DDD0",
  soil: "#6B4423",
  grain: "#E2B84A",
  oil: "#C49212",
};

function circle(cx: number, cy: number, radius: number) {
  const builder = Skia.PathBuilder.Make();
  builder.addCircle(cx, cy, radius);
  return builder.build();
}

function roundTray(width: number, height: number, inset: number, radius: number) {
  const builder = Skia.PathBuilder.Make();
  builder.addRRect(
    Skia.RRectXY(
      Skia.XYWHRect(inset, inset, width - inset * 2, height - inset * 2),
      radius,
      radius,
    ),
  );
  return builder.build();
}

function clothFolds(cx: number, cy: number, radius: number) {
  const builder = Skia.PathBuilder.Make();
  builder.moveTo(cx - radius * 0.38, cy - radius * 0.05);
  builder.quadTo(cx - radius * 0.08, cy + radius * 0.32, cx + radius * 0.18, cy - radius * 0.02);
  builder.moveTo(cx - radius * 0.12, cy + radius * 0.16);
  builder.quadTo(cx + radius * 0.16, cy + radius * 0.02, cx + radius * 0.4, cy + radius * 0.22);
  return builder.build();
}

function shine(cx: number, cy: number, radius: number) {
  const builder = Skia.PathBuilder.Make();
  builder.addArc(
    Skia.XYWHRect(cx - radius, cy - radius, radius * 2, radius * 2),
    206,
    118,
  );
  return builder.build();
}

function sampleMarks(sample: SampleKind, cx: number, cy: number, radius: number): Ink[] {
  if (sample === "cloth") {
    return [
      {
        path: clothFolds(cx, cy, radius),
        color: "#C9C2B2",
        style: "stroke",
        strokeWidth: Math.max(1.5, radius * 0.06),
      },
    ];
  }
  if (sample === "soil") {
    const specks: Array<[number, number, number, string]> = [
      [-0.22, -0.08, 0.09, "#3E2716"],
      [0.2, 0.1, 0.07, "#3E2716"],
      [-0.06, 0.24, 0.055, "#2C1B0E"],
      [0.16, -0.22, 0.05, "#8A5A32"],
    ];
    return specks.map(([dx, dy, scale, color]) => ({
      path: circle(cx + dx * radius, cy + dy * radius, radius * scale),
      color,
    }));
  }
  if (sample === "grain") {
    const kernels: Array<[number, number, number, string]> = [
      [-0.22, -0.12, 0.11, "#F4D98A"],
      [0.16, -0.16, 0.09, "#C9962A"],
      [0.02, 0.02, 0.12, "#F6E2A4"],
      [-0.18, 0.2, 0.08, "#C9962A"],
      [0.22, 0.16, 0.1, "#F4D98A"],
      [0.04, 0.26, 0.07, "#A97820"],
    ];
    return kernels.map(([dx, dy, scale, color]) => ({
      path: circle(cx + dx * radius, cy + dy * radius, radius * scale),
      color,
    }));
  }
  return [
    { path: circle(cx, cy + radius * 0.06, radius * 0.34), color: "#6A4E0C" },
    {
      path: circle(cx - radius * 0.16, cy - radius * 0.18, radius * 0.12),
      color: sampleTheme.white,
      opacity: 0.8,
    },
  ];
}

function buildTray(cups: SampleCup[], width: number, height: number) {
  const tray = roundTray(width, height, 0, 32);
  const lip = roundTray(width, height, 12, 24);
  const cols = 3;
  const rows = 2;
  const padX = width * 0.08;
  const padY = height * 0.12;
  const cellW = (width - padX * 2) / cols;
  const cellH = (height - padY * 2) / rows;
  const radius = Math.min(cellW, cellH) * 0.36;

  const drawn = cups.map((cup, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const cx = padX + cellW * col + cellW / 2;
    const cy = padY + cellH * row + cellH / 2;
    const wellRadius = radius * 0.64;
    const marks =
      cup.sample == null ? [] : sampleMarks(cup.sample, cx, cy, wellRadius);
    return {
      slot: cup.slot,
      shadow: circle(cx, cy + radius * 0.14, radius * 0.92),
      rim: circle(cx, cy, radius),
      well: circle(cx, cy, wellRadius),
      wellColor: cup.sample == null ? sampleTheme.well : FILLS[cup.sample],
      shinePath: shine(cx, cy - wellRadius * 0.08, wellRadius * 0.72),
      marks,
    };
  });

  return { tray, lip, drawn };
}

export function SampleTrayPicture({
  cups,
  width,
  height,
}: {
  cups: SampleCup[];
  width: number;
  height: number;
}) {
  const picture = useMemo(
    () => buildTray(cups, width, height),
    [cups, width, height],
  );

  return (
    <Canvas style={{ width, height }}>
      <Path path={picture.tray} color={sampleTheme.yellow} />
      <Path
        path={picture.lip}
        color={sampleTheme.black}
        style="stroke"
        strokeWidth={3}
        opacity={0.16}
      />
      {picture.drawn.map((cup) => (
        <Path
          key={`shadow-${cup.slot}`}
          path={cup.shadow}
          color={sampleTheme.black}
          opacity={0.16}
        />
      ))}
      {picture.drawn.map((cup) => (
        <Path key={`rim-${cup.slot}`} path={cup.rim} color={sampleTheme.white} />
      ))}
      {picture.drawn.map((cup) => (
        <Path key={`well-${cup.slot}`} path={cup.well} color={cup.wellColor} />
      ))}
      {picture.drawn.map((cup) =>
        cup.marks.map((mark, markIndex) => (
          <Path
            key={`mark-${cup.slot}-${markIndex}`}
            path={mark.path}
            color={mark.color}
            opacity={mark.opacity}
            style={mark.style ?? "fill"}
            strokeWidth={mark.strokeWidth}
          />
        )),
      )}
      {picture.drawn.map((cup) => (
        <Path
          key={`shine-${cup.slot}`}
          path={cup.shinePath}
          color={sampleTheme.white}
          style="stroke"
          strokeWidth={2}
          opacity={0.75}
        />
      ))}
    </Canvas>
  );
}
