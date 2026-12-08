import { StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

import { sampleTheme } from "../sampleTheme";
import { renderSamplePage } from "./renderSamplePage";
import { SampleHeader, useSampleNav, useScreenInset } from "./SampleChrome";
import { useSampleCup } from "./useSampleCup";

export function SamplePageScreen() {
  const navigation = useSampleNav();
  const insets = useScreenInset();
  const { cups, filledCount } = useSampleCup();
  const html = renderSamplePage(cups, filledCount);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <SampleHeader title="The tray" action="Back" onAction={() => navigation.goBack()} />
      <WebView
        source={{ html }}
        originWhitelist={["about:blank"]}
        javaScriptEnabled={false}
        domStorageEnabled={false}
        setSupportMultipleWindows={false}
        allowFileAccess={false}
        onShouldStartLoadWithRequest={(request) => request.url === "about:blank"}
        style={styles.page}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: sampleTheme.black,
  },
  page: {
    flex: 1,
    backgroundColor: sampleTheme.black,
  },
});
