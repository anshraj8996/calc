import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [fontsLoaded, fontError] = useFonts({
		ComicShanns: require("../assets/fonts/Font.otf"),
	});

	useEffect(() => {
		if (fontsLoaded || fontError) {
			SplashScreen.hideAsync();
		}
	}, [fontsLoaded, fontError]);

	if (!fontsLoaded && !fontError) {
		return null;
	}

	return (
		<>
			<StatusBar hidden />

			<Stack
				screenOptions={{
					headerShown: false,
					animation: "fade",
					contentStyle: {
						backgroundColor: "#121212",
					},
				}}
			/>
		</>
	);
}
