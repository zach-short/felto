// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("node:path");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);
const artRoot = path.resolve(__dirname, "../assets");

config.transformer.babelTransformerPath = require.resolve("./svg-transformer.js");
config.resolver.assetExts = config.resolver.assetExts.filter((ext) => ext !== "svg");
config.resolver.sourceExts = [...config.resolver.sourceExts, "svg"];

config.resolver.assetExts = [...config.resolver.assetExts, "riv"];
config.resolver.assetExts = [...config.resolver.assetExts, "lottie"];

config.watchFolders = [...config.watchFolders, artRoot];
config.resolver.nodeModulesPaths = [path.resolve(__dirname, "node_modules")];

module.exports = config;
