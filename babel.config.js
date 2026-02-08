module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['.'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@presentation': './src/presentation',
          '@domain': './src/domain',
          '@data': './src/data',
          '@core': './src/core',
        },
      },
    ],
  ],
};
