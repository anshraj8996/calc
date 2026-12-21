import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { theme } from "../theme";

const { colors, spacing, radius, font } = theme;

const KEYS = [
	["C", "(", "%", "÷"],
	["7", "8", "9", "×"],
	["4", "5", "6", "−"],
	["1", "2", "3", "+"],
	["00", "0", ".", "="],
];

const ICONS: Record<string, string> = {
	"%": "percent",
	"÷": "divide",
	"×": "xmark",
	"−": "minus",
	"+": "plus",
	"=": "equals",
};

function calculate(input: string): number {
	const t: string[] = input.match(/\d+\.?\d*|\.\d+|[()%+−×÷]/g) ?? [];
	let i = 0;

	function sum(): number {
		let a = product().value;
		while (t[i] === "+" || t[i] === "−") {
			const op = t[i++];
			const b = product();
			const n = b.percent ? a * b.value : b.value;
			a = op === "+" ? a + n : a - n;
		}
		return a;
	}

	function product() {
		let a = single();
		while (i < t.length && !["+", "−", ")"].includes(t[i])) {
			const op = t[i] === "×" || t[i] === "÷" ? t[i++] : "×";
			const b = single().value;
			a = {
				value: op === "÷" ? a.value / b : a.value * b,
				percent: false,
			};
		}
		return a;
	}

	function single(): { value: number; percent: boolean } {
		const token = t[i++];
		if (token === "−") {
			const next = single();
			return { value: -next.value, percent: next.percent };
		}
		let value: number;
		if (token === "(") {
			value = sum();
			if (t[i] === ")") i++;
		} else {
			value = Number(token);
		}
		let percent = false;
		while (t[i] === "%") {
			i++;
			value /= 100;
			percent = true;
		}
		return { value, percent };
	}

	const result = sum();
	if (i < t.length || !Number.isFinite(result)) throw new Error("Invalid");
	return result;
}

const format = (n: number) =>
	String(Number(n.toPrecision(12))).replace(/-/g, "−");

export default function Calculator() {
	const [expr, setExpr] = useState("");
	const [done, setDone] = useState(false);
	const [error, setError] = useState(false);

	let preview = "";
	if (!done && /[+−×÷%(]/.test(expr)) {
		try {
			preview = format(calculate(expr));
		} catch {}
	}

	function press(key: string) {
		setError(false);

		if (key === "=") {
			if (!expr) return;
			try {
				setExpr(format(calculate(expr)));
				setDone(true);
			} catch {
				setError(true);
			}
			return;
		}

		setDone(false);
		if (key === "C") return setExpr("");
		if (key === "back") return setExpr(expr.slice(0, -1));

		const base = done && !["+", "−", "×", "÷", "%"].includes(key) ? "" : expr;

		if (key === ".") {
			const current = base.match(/[\d.]*$/)?.[0] ?? "";
			if (current.includes(".")) return setExpr(base);
			return setExpr(base + (current ? "." : "0."));
		}
		setExpr(base + key);
	}

	return (
		<View style={styles.screen}>
			<Pressable
				style={styles.icon}
				onPress={() => router.push("/settings")}
				accessibilityLabel="Settings"
			>
				<FontAwesome6 name="gear" size={24} color={colors.textMuted} />
			</Pressable>

			<View style={styles.display}>
				<Text style={styles.expr} numberOfLines={1} adjustsFontSizeToFit>
					{expr || "0"}
				</Text>
				<Text
					style={[styles.preview, error && { color: colors.accent }]}
					numberOfLines={1}
				>
					{error ? "Check the expression" : preview || " "}
				</Text>
			</View>

			<Pressable
				style={[styles.icon, styles.back]}
				onPress={() => press("back")}
				accessibilityLabel="Backspace"
			>
				<FontAwesome6 name="delete-left" size={26} color={colors.textMuted} />
			</Pressable>

			{KEYS.map((row, r) => (
				<View key={r} style={styles.row}>
					{row.map((key) => {
						const isEquals = key === "=";
						const color = isEquals
							? colors.textOnEquals
							: "÷×−+".includes(key)
								? colors.accent
								: colors.text;

						return (
							<Pressable
								key={key}
								onPress={() => press(key)}
								onLongPress={key === "(" ? () => press(")") : undefined}
								accessibilityLabel={key}
								style={({ pressed }) => [
									styles.key,
									isEquals && {
										backgroundColor: colors.equalsKey,
									},
									pressed && styles.pressed,
								]}
							>
								{ICONS[key] ? (
									<FontAwesome6 name={ICONS[key]} size={24} color={color} />
								) : (
									<Text style={[styles.label, { color }]}>
										{key === "(" ? "( )" : key}
									</Text>
								)}
							</Pressable>
						);
					})}
				</View>
			))}
		</View>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		padding: spacing,
		paddingTop: spacing * 3,
		paddingBottom: spacing * 2,
		gap: spacing,
		backgroundColor: colors.background,
	},
	icon: { alignSelf: "flex-start", padding: spacing },
	back: { alignSelf: "flex-end" },
	display: {
		flex: 1,
		justifyContent: "flex-end",
		paddingHorizontal: spacing,
	},
	expr: {
		color: colors.text,
		fontFamily: font,
		fontSize: 64,
		textAlign: "right",
	},
	preview: {
		color: colors.textMuted,
		fontFamily: font,
		fontSize: 28,
		textAlign: "right",
	},
	row: { flexDirection: "row", gap: spacing },
	key: {
		flex: 1,
		height: 72,
		borderRadius: radius,
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: colors.numberKey,
	},
	pressed: { opacity: 0.6 },
	label: { fontFamily: font, fontSize: 30 },
});
