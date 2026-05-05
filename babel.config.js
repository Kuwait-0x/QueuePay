module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['module-resolver', {
      root: ['./src'],
      alias: {
        '@services': './src/services',
        '@db': './src/db',
        '@store': './src/store',
        '@hooks': './src/hooks',
        '@utils': './src/utils',
        '@components': './src/components',
        '@screens': './src/screens',
      },
    }],
  ],
};
