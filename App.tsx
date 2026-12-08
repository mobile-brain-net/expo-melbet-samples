import { NavigationContainer, DefaultTheme, type Theme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { CupListScreen } from "./src/sample/CupListScreen";
import { SamplePageScreen } from "./src/sample/SamplePageScreen";
import type { SampleTrayStack } from "./src/sample/routes";
import { TrayScreen } from "./src/sample/TrayScreen";
import { theme } from "./src/theme";

const Stack = createNativeStackNavigator<SampleTrayStack>();

const navTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: theme.black,
    card: theme.black,
    text: theme.white,
    primary: theme.yellow,
    border: theme.black,
    notification: theme.yellow,
  },
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: theme.black }}>
      <SafeAreaProvider>
        <NavigationContainer theme={navTheme}>
          <StatusBar style="light" />
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: theme.black },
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
