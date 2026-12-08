import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { sampleTheme } from "../sampleTheme";
import { SampleHeaderMark } from "./SampleHeaderMark";
import type { SampleTrayStack } from "./routes";

export function SampleHeader({
  title,
  action,
  onAction,
}: {
  title: string;
  action: string;
  onAction: () => void;
}) {
  return (
    <View style={styles.bar}>
      <SampleHeaderMark />
      <Text style={styles.title}>{title}</Text>
      <Pressable
        onPress={onAction}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel={action}
        style={styles.action}
      >
        <Text style={styles.actionText}>{action}</Text>
      </Pressable>
    </View>
  );
}

export function useSampleNav() {
  return useNavigation<NativeStackNavigationProp<SampleTrayStack>>();
}

export function screenBottom(inset: number) {
  return Math.max(inset, 12) + 18;
}

export function useScreenInset() {
  return useSafeAreaInsets();
}

export const screenStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: sampleTheme.black,
  },
  count: {
    color: sampleTheme.white,
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 16,
  },
  button: {
    backgroundColor: sampleTheme.yellow,
    borderRadius: 16,
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  buttonDim: {
    opacity: 0.4,
  },
  buttonPressed: {
    opacity: 0.82,
  },
  buttonText: {
    color: sampleTheme.black,
    fontSize: 17,
    fontWeight: "700",
  },
});

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
    gap: 12,
  },
  title: {
    flex: 1,
    color: sampleTheme.white,
    fontSize: 20,
    fontWeight: "700",
  },
  action: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  actionText: {
    color: sampleTheme.yellow,
    fontSize: 17,
    fontWeight: "700",
  },
});
