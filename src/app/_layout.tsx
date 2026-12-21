import { useEffect } from "react";
import { Stack, ThemeProvider, DarkTheme } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { theme } from "../theme";

SplashScreen.preventAutoHideAsync();
const navTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: theme.colors.background },
};

export default function RootLayout() {
  const [loaded, error] = useFonts({
    [theme.font]: require("@/assets/fonts/Font.otf"),
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <ThemeProvider value={navTheme}>
      <StatusBar hidden />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      />
    </ThemeProvider>
  );
}
