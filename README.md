# Calc

A small, minimal calculator for Android, built with Expo and React Native.

## Features

- Addition, subtraction, multiplication and division
- Percentages (`200 + 10%` = `220`)
- Brackets: tap `( )` to open, hold it to close
- Live result preview while you type
- Dark theme with soft pastel colours
- Comic-style typography
- Settings page with a link to the source code

## Requirements

- [Node.js](https://nodejs.org) (LTS)
- [Bun](https://bun.sh)

## Getting started

```bash
git clone https://github.com/anshraj8996/calc.git
cd calc
bun install
bun run start
```

Then open the app on an Android emulator, or on your phone with a compatible version of Expo Go.

## Build your own APK

You need a free [Expo account](https://expo.dev).

```bash
bun add -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview
```

When the build finishes, open the link EAS gives you and install the APK.

> **Forking this project?** Remove `owner` and `extra.eas.projectId` from `app.json` (if present) before running `eas build:configure`, so the project links to your account.

## License

Calc is licensed under the **Apache License 2.0**. See [LICENSE](./LICENSE) for the full text.
