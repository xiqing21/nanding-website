module.exports = {
  moduleNameMapper: {
    '^react-router-dom$': 'react-router-dom',
  },
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  transformIgnorePatterns: [
    '/node_modules/(?!react-router-dom)',
  ],
};