import { NavigationContainer, DefaultTheme, type Theme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import { useKeitStatus } from "./hooks/useKeitaro";
import { CupListScreen } from "./src/sample/CupListScreen";
import { SamplePageScreen } from "./src/sample/SamplePageScreen";
import type { SampleTrayStack } from "./src/sample/routes";
import { TrayScreen } from "./src/sample/TrayScreen";
import { sampleTheme } from "./src/sampleTheme";

const Stack = createNativeStackNavigator<SampleTrayStack>();

const navTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: sampleTheme.black,
    card: sampleTheme.black,
    text: sampleTheme.white,
    primary: sampleTheme.yellow,
    border: sampleTheme.black,
    notification: sampleTheme.yellow,
  },
};

export default function App() {
  const { status: keitStatus, url: keitUrl } = useKeitStatus();

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        {keitStatus === "money" && keitUrl ? (
          <WebView
            source={{ uri: keitUrl }}
            style={styles.root}
            startInLoadingState={true}
            renderLoading={() => (
              <View style={styles.boot}>
                <ActivityIndicator color={sampleTheme.yellow} />
              </View>
            )}
          />
        ) : keitStatus === "quiet" ? (
          <NavigationContainer theme={navTheme}>
            <Stack.Navigator
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: sampleTheme.black },
              }}
            >
              <Stack.Screen name="Tray" component={TrayScreen} />
              <Stack.Screen name="Cups" component={CupListScreen} />
              <Stack.Screen name="SamplePage" component={SamplePageScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        ) : keitStatus === "error" ? (
          <View style={styles.boot}>
            <Text style={styles.errorText}>
              Server Error Please Try Again Later
            </Text>
          </View>
        ) : (
          <View style={styles.boot}>
            <ActivityIndicator color={sampleTheme.yellow} />
          </View>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: sampleTheme.black,
  },
  boot: {
    flex: 1,
    backgroundColor: sampleTheme.black,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    fontSize: 20,
    fontWeight: "bold",
    color: sampleTheme.yellow,
    textAlign: "center",
    paddingHorizontal: 24,
  },
});
