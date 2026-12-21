# Calc

A personal calculator application built with Expo and React Native.

## Features

- Minimal monochrome interface.
- Dark and light themes.
- Automatic device theme detection on first launch.
- Persistent theme preference using AsyncStorage.
- Orange accent color.
- Custom Comic typography.

## Requirements

- Node.js (LTS)
- bun
- Expo account
- EAS CLI

## Getting Started

Clone the repository:

```bash
git clone https://github.com/anshraj8996/calc.git
cd calc
```

Install dependencies:

```bash
bun install
```

Start the development server:

```bash
bunx expo start
```

## Building with EAS

You can build your own application using your Expo account.

### 1. Install EAS CLI

```bash
npm install -g eas-cli
```

### 2. Sign in to Expo

```bash
eas login
```

### 3. Configure your project

```bash
eas build:configure
```

This connects the project to your Expo account and configures EAS.

### 4. Build Android

```bash
eas build --platform android
```

### Build iOS

```bash
eas build --platform ios
```

Follow the prompts and wait for EAS to finish building your application.

## License

This project **Calc** is licensed under **Apache License 2.0**.

See the [LICENSE](./LICENSE) file for full license text.
