export default {
  displayName: 'customer-portal',
  preset: '../../jest.preset.js',
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.[tj]sx?$': ['@swc/jest'],
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  setupFilesAfterEach: [],
  coverageDirectory: '../../coverage/apps/customer-portal',
};
