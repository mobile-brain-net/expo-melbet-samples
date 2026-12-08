import { Canvas, Path, Skia } from "@shopify/react-native-skia";
import { useMemo } from "react";

import { sampleTheme } from "../sampleTheme";

const MARK = 28;

function blockMark() {
  const builder = Skia.PathBuilder.Make();
  builder.moveTo(3, 25);
  builder.lineTo(3, 3);
  builder.lineTo(9.2, 3);
  builder.lineTo(14, 13.4);
  builder.lineTo(18.8, 3);
  builder.lineTo(25, 3);
  builder.lineTo(25, 25);
  builder.lineTo(19.6, 25);
  builder.lineTo(19.6, 12.2);
  builder.lineTo(14, 21.2);
  builder.lineTo(8.4, 12.2);
  builder.lineTo(8.4, 25);
  builder.close();
  return builder.build();
}

export function SampleHeaderMark() {
  const path = useMemo(() => blockMark(), []);
  return (
    <Canvas style={{ width: MARK, height: MARK }}>
      <Path path={path} color={sampleTheme.white} />
    </Canvas>
  );
}
