const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const { shareGallery } = require('../src/withoutExpo/metro.config');

module.exports = mergeConfig(
  getDefaultConfig(__dirname),
  shareGallery(__dirname, { reactNative: 'react-native-macos' }),
  {
    serializer: {
      getModulesRunBeforeMainModule: () => [
        require.resolve('react-native-macos/Libraries/Core/InitializeCore'),
      ],
    },
  },
);
