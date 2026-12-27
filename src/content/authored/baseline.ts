/**
 * Version baseline for authored lessons.
 *
 * Examples and simulated output use illustrative versions from this baseline.
 * Learners are always told to verify against the tools actually installed on
 * their machine; simulations never read the local toolchain.
 */
export const CONTENT_BASELINE = {
  verifiedOn: "2026-12-25",
  node: "Node.js 24 LTS (illustrative)",
  npm: "npm 11 (illustrative)",
  expo: "Expo SDK 54 (illustrative)",
  reactNative: "React Native 0.81 (illustrative)",
  jdk: "JDK 17 (illustrative)",
  android: "Android 15 / API 35 examples (illustrative)",
  summary:
    "Examples use illustrative versions from this baseline. Version numbers in code samples and simulator output are not read from your machine — always verify with node -v, npm ls, npx expo-doctor and the current official documentation.",
  verifyCommands: [
    "node -v",
    "npm -v",
    "npm ls expo react-native react --depth=0",
    "npx expo-doctor",
    "npx expo config --type public",
  ],
} as const;
