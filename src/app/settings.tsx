import {
	View,
	Text,
	Image,
	Pressable,
	Linking,
	StyleSheet,
} from "react-native";
import { router } from "expo-router";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { theme } from "../theme";

const { colors, spacing, radius, font } = theme;

export default function Settings() {
	return (
		<View style={styles.screen}>
			<Pressable
				style={styles.back}
				onPress={() => router.back()}
				accessibilityLabel="Back"
			>
				<FontAwesome6 name="arrow-left" size={24} color={colors.text} />
			</Pressable>

			<View style={styles.card}>
				<Image source={require("@/assets/icon.png")} style={styles.logo} />
				<Text style={styles.name}>Calc - by @anshraj8996</Text>
				<Pressable
					style={styles.github}
					onPress={() => Linking.openURL("https://github.com/anshraj8996/calc")}
					accessibilityRole="link"
					accessibilityLabel="Open GitHub"
				>
					<FontAwesome6 name="github" size={28} color={colors.text} />
				</Pressable>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		padding: spacing,
		paddingTop: spacing * 3,
		gap: spacing,
		backgroundColor: colors.background,
	},
	back: { alignSelf: "flex-start", padding: spacing },
	card: {
		flexDirection: "row",
		alignItems: "center",
		gap: spacing,
		padding: spacing,
		borderRadius: radius,
		backgroundColor: colors.surface,
	},
	logo: { width: 48, height: 48, borderRadius: 12 },
	name: { flex: 1, color: colors.text, fontFamily: font, fontSize: 26 },
	github: { padding: spacing },
});
