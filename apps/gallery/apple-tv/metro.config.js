const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const { shareGallery } = require('../src/withoutExpo/metro.config');

module.exports = mergeConfig(getDefaultConfig(__dirname), shareGallery(__dirname));
