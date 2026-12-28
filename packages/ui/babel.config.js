/** React Compiler memoizes every component and hook. A component it cannot follow stops the build. */
const REACT_COMPILER = [
  'babel-plugin-react-compiler',
  { target: '19', panicThreshold: 'all_errors' },
];

module.exports = (api) => {
  if (api.env('test')) return { presets: ['babel-preset-expo'], plugins: [REACT_COMPILER] };
  return {
    plugins: [REACT_COMPILER],
    presets: [
      ['@babel/preset-react', { runtime: 'automatic' }],
      ['@babel/preset-typescript', { onlyRemoveTypeImports: false }],
    ],
  };
};
