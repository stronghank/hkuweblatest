module.exports = {
  presets: ["next/babel"],
  plugins: [
    [
      "@babel/plugin-transform-runtime",
      {
        helpers: true,
        regenerator: true,
        useESModules: false, // Force CJS helpers
      },
    ],
  ],
};
