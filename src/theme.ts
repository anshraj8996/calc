const base = {
  950: "#16161E",
  900: "#1E1E29",
  800: "#272735",
  700: "#313143",
  600: "#3D3D53",
};

const pastel = {
  peach: "#FFC09F",
  lavender: "#C7B8F5",
  cream: "#F1EDE4",
  mist: "#A5A3BC",
};

export const theme = {
  colors: {
    background: base[950],
    surface: base[900],
    accent: pastel.lavender,

    numberKey: base[800],
    functionKey: base[700],
    operatorKey: base[600],
    equalsKey: pastel.peach,

    text: pastel.cream,
    textMuted: pastel.mist,
    textOnEquals: base[950],

    border: base[700],
  },
  radius: 20,
  spacing: 12,
  font: "ComicShanns",
};
