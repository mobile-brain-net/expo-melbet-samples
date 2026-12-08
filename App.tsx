import { NavigationContainer, DefaultTheme, type Theme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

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
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: sampleTheme.black }}>
      <SafeAreaProvider>
        <NavigationContainer theme={navTheme}>
          <StatusBar style="light" />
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
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
