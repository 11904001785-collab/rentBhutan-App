
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.resolver.blockList = [
  /RentBhutan-location-fix[\/\\].*/,
];

module.exports = config;
