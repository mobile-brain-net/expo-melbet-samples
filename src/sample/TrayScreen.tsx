import { Pressable, ScrollView, Text, useWindowDimensions, View } from "react-native";

import {
  SampleHeader,
  screenBottom,
  screenStyles,
  useSampleNav,
  useScreenInset,
} from "./SampleChrome";
import { SampleTrayPicture } from "./SampleTrayPicture";
import { useSampleCup } from "./useSampleCup";
import { sampleCountWords } from "./words";

export function TrayScreen() {
  const navigation = useSampleNav();
  const insets = useScreenInset();
  const { width, height } = useWindowDimensions();
  const { cups, filledCount, setSampleCup, tipSampleCup } = useSampleCup();
  const trayWidth = Math.min(width - 32, 520);
  const trayHeight = Math.min(trayWidth * 0.78, Math.max(220, height * 0.46));
  const openCups = cups.some((cup) => cup.sample == null);
  const canTip = filledCount > 0;

  return (
    <View style={[screenStyles.root, { paddingTop: insets.top }]}>
      <SampleHeader
        title="Sample tray"
        action="Cups"
        onAction={() => navigation.navigate("Cups")}
      />
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingBottom: 12,
        }}
      >
        <Text style={screenStyles.count}>{sampleCountWords(filledCount)}</Text>
        <SampleTrayPicture cups={cups} width={trayWidth} height={trayHeight} />
      </ScrollView>
      <View
        style={{
          paddingHorizontal: 20,
          paddingBottom: screenBottom(insets.bottom),
          gap: 12,
        }}
      >
        <Pressable
          onPress={setSampleCup}
          accessibilityRole="button"
          accessibilityLabel="Set a sample"
          style={({ pressed }) => [
            screenStyles.button,
            !openCups && screenStyles.buttonDim,
            pressed && screenStyles.buttonPressed,
          ]}
        >
          <Text style={screenStyles.buttonText}>Set a sample</Text>
        </Pressable>
        <Pressable
          onPress={tipSampleCup}
          accessibilityRole="button"
          accessibilityLabel="Tip the last cup"
          style={({ pressed }) => [
            screenStyles.button,
            !canTip && screenStyles.buttonDim,
            pressed && screenStyles.buttonPressed,
          ]}
        >
          <Text style={screenStyles.buttonText}>Tip the last cup</Text>
        </Pressable>
        <Pressable
          onPress={() => navigation.navigate("SamplePage")}
          accessibilityRole="button"
          accessibilityLabel="Open the tray"
          style={({ pressed }) => [screenStyles.button, pressed && screenStyles.buttonPressed]}
        >
          <Text style={screenStyles.buttonText}>Open the tray</Text>
        </Pressable>
      </View>
    </View>
  );
}
