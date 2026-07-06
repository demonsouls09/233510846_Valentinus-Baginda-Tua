import "react-native-gesture-handler";
import React from "react";
import { Provider as PaperProvider } from "react-native-paper";
import { StatusBar } from "expo-status-bar";
import AppNavigator from "./src/navigation/AppNavigator";
import { EduGuideProvider, useEduGuide } from "./src/context/EduGuideContext";
import { buildTheme } from "./src/theme/theme";

export default function App() {
  return (
    <EduGuideProvider>
      <ThemedApp />
    </EduGuideProvider>
  );
}

function ThemedApp() {
  const { settings } = useEduGuide();
  const theme = buildTheme(settings.darkMode);

  return (
    <PaperProvider theme={theme}>
      <StatusBar style={settings.darkMode ? "light" : "dark"} />
      <AppNavigator />
    </PaperProvider>
  );
}
