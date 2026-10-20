// Expo SDK 52+ configures Metro for pnpm monorepos automatically
// (workspace watch folders and node_modules resolution).
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, { input: "./src/global.css" });
