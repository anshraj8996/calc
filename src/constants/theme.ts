import AsyncStorage from "@react-native-async-storage/async-storage";
import type { ColorSchemeName } from "react-native";

export type ThemeMode = "dark" | "light";

export const THEME_STORAGE_KEY = "@calc-simply/theme";

export const FONT_FAMILY = "ComicShanns";

export const themes = {
	dark: {
		mode: "dark" as const,

		colors: {
			background: "#121212",
			primary: "#1A1A1A",
			secondary: "#242424",

			accent: "#F28C28",

			text: "#F2EBDD",
			textSecondary: "#BDB7AA",

			border: "#333333",
			muted: "#777777",
		},
	},

	light: {
		mode: "light" as const,

		colors: {
			background: "#F2EBDD",
			primary: "#FFFFFF",
			secondary: "#E8E2D8",

			accent: "#F28C28",

			text: "#171717",
			textSecondary: "#68645C",

			border: "#D8D1C6",
			muted: "#89847B",
		},
	},
} as const;

export type AppTheme = (typeof themes)[ThemeMode];

export async function getInitialTheme(
	deviceTheme: ColorSchemeName,
): Promise<ThemeMode> {
	try {
		const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);

		if (savedTheme === "dark" || savedTheme === "light") {
			return savedTheme;
		}

		const initialTheme: ThemeMode = deviceTheme === "light" ? "light" : "dark";

		await AsyncStorage.setItem(THEME_STORAGE_KEY, initialTheme);

		return initialTheme;
	} catch {
		return deviceTheme === "light" ? "light" : "dark";
	}
}

export async function toggleTheme(currentTheme: ThemeMode): Promise<ThemeMode> {
	const nextTheme: ThemeMode = currentTheme === "dark" ? "light" : "dark";

	await AsyncStorage.setItem(THEME_STORAGE_KEY, nextTheme);

	return nextTheme;
}

export function getTheme(mode: ThemeMode): AppTheme {
	return themes[mode];
}
