const path = require('node:path');

const source = path.join(__dirname, '..');
const library = path.join(__dirname, '../../../../packages/ui/build');

/**
 * What Metro needs in the folders `mac` and `apple-tv`. Each has a React Native of its own, so
 * everything that the pages and the library import has to come from there.
 */
const shareGallery = (root, { reactNative = 'react-native' } = {}) => {
  const entry = path.join(root, 'index.js');

  const resolveRequest = (context, name, platform) => {
    if (name === 'expo-router') {
      return { type: 'sourceFile', filePath: path.join(__dirname, 'router.tsx') };
    }
    if (name === '@everykit/ui') {
      return { type: 'sourceFile', filePath: path.join(library, 'index.js') };
    }
    if (name.startsWith('@/')) {
      return context.resolveRequest(context, path.join(source, name.slice(2)), platform);
    }

    const isReactNative = name === 'react-native' || name.startsWith('react-native/');
    const isPackage = !name.startsWith('.') && !path.isAbsolute(name);
    const isOutside = !context.originModulePath.startsWith(root + path.sep);
    return context.resolveRequest(
      isReactNative || (isPackage && isOutside) ? { ...context, originModulePath: entry } : context,
      isReactNative ? name.replace('react-native', reactNative) : name,
      platform,
    );
  };

  return { watchFolders: [source, library], resolver: { resolveRequest } };
};

module.exports = { shareGallery };
