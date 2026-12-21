import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { theme } from "../theme";

const { colors, spacing, radius, font } = theme;

const KEYS = [
  ["+/−", "(", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["C", "0", ".", "="],
];

const ICONS: Record<string, string> = {
  "+/−": "plus-minus",
  "%": "percent",
  "÷": "divide",
  "×": "xmark",
  "−": "minus",
  "+": "plus",
  "=": "equals",
};

// Small math reader, so we don't need eval
function calculate(input: string): number {
  const t: string[] = input.match(/\d+\.?\d*|\.\d+|[()%+−×÷]/g) ?? [];
  let i = 0;

  function sum(): number {
    let a = product().value;
    while (t[i] === "+" || t[i] === "−") {
      const op = t[i++];
      const b = product();
      const n = b.percent ? a * b.value : b.value; // 200 + 10% = 220
      a = op === "+" ? a + n : a - n;
    }
    return a;
  }

  function product() {
    let a = single();
    while (i < t.length && !["+", "−", ")"].includes(t[i])) {
      const op = t[i] === "×" || t[i] === "÷" ? t[i++] : "×"; // 2(3) = 6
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
  const [done, setDone] = useState(false); // true right after "="
  const [error, setError] = useState(false);

  // Live result while typing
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

    // +/− flips the sign of the last number
    if (key === "+/−") {
      const number = expr.match(/(\d+\.?\d*|\.\d+)%?$/)?.[0];
      if (!number) return;
      const before = expr.slice(0, -number.length);
      if (/(^|[+−×÷(])−$/.test(before))
        return setExpr(before.slice(0, -1) + number);
      const times = /[)%]$/.test(before) ? "×" : "";
      return setExpr(before + times + "−" + number);
    }

    // After "=", a number starts fresh and an operator continues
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
        style={styles.back}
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
  back: { alignSelf: "flex-end", padding: spacing },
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
