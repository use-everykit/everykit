const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// These have a React Native of their own, which must not mix with the one of this app.
const separate = /[/\\]apps[/\\]gallery[/\\](?:mac|apple-tv)[/\\]/;

config.resolver.blockList = [config.resolver.blockList ?? []].flat().concat(separate);

module.exports = config;
