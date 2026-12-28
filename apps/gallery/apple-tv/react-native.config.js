const path = require('node:path');

module.exports = {
  dependencies: {
    // Metro finds the library by itself, CocoaPods needs its native part.
    '@everykit/ui': { root: path.join(__dirname, '../../../packages/ui') },
  },
  project: {
    ios: {
      sourceDir: './tvos',
      // `npm run pods` does it.
      automaticPodsInstallation: false,
    },
  },
};
