import jestPlaywrightConfig from './jest-playwright.config.mjs';

export default {
  rootDir: '.',
  testTimeout: 300000,
  testMatch: ['<rootDir>/*.test.js'],
  preset: 'jest-playwright-preset',
  // The preset only finds its own config file through require(), so pass the options here instead
  testEnvironmentOptions: { 'jest-playwright': jestPlaywrightConfig },
};
