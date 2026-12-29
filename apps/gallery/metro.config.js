const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Apps with packages of their own, which must not mix with the ones of this app.
const separate = /[/\\]apps[/\\]gallery[/\\](?:mac|apple-tv|desktop)[/\\]/;

config.resolver.blockList = [config.resolver.blockList ?? []].flat().concat(separate);

module.exports = config;
