import { ScrollView, StyleSheet, Text, View } from "react-native";

import { sampleTheme } from "../sampleTheme";
import {
  SampleHeader,
  screenStyles,
  useSampleNav,
  useScreenInset,
} from "./SampleChrome";
import type { SampleKind } from "./types";
import { useSampleCup } from "./useSampleCup";
import { cupLine } from "./words";

const WELL: Record<SampleKind, string> = {
  cloth: "#E4DDD0",
  soil: "#6B4423",
  grain: "#E2B84A",
  oil: "#C49212",
};

function MiniCup({ sample }: { sample: SampleKind | null }) {
  return (
    <View style={styles.rim}>
      <View
        style={[
          styles.well,
          { backgroundColor: sample == null ? sampleTheme.well : WELL[sample] },
        ]}
      />
    </View>
  );
}

export function CupListScreen() {
  const navigation = useSampleNav();
  const insets = useScreenInset();
  const { cups } = useSampleCup();

  return (
    <View style={[screenStyles.root, { paddingTop: insets.top }]}>
      <SampleHeader
        title="Cups"
        action="Tray"
        onAction={() => navigation.navigate("Tray")}
      />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 8,
          paddingBottom: insets.bottom + 28,
        }}
      >
        <Text style={styles.lead}>Each cup on the tray.</Text>
        {cups.map((cup) => (
          <View key={cup.slot} style={styles.row}>
            <MiniCup sample={cup.sample} />
            <Text style={styles.line}>{cupLine(cup.slot, cup.sample)}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  lead: {
    color: sampleTheme.white,
    fontSize: 16,
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#2A2A2A",
  },
  line: {
    flex: 1,
    color: sampleTheme.white,
    fontSize: 18,
  },
  rim: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: sampleTheme.white,
    alignItems: "center",
    justifyContent: "center",
  },
  well: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
});
