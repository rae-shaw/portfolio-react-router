module.exports = {
  testEnvironment: "jsdom",
  moduleNameMapper: {
    "^~/(.*)$": "<rootDir>/app/$1",
    "\\.(jpg|jpeg|png|gif|webp|svg)$": "<rootDir>/test/fileMock.cjs",
  },
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        tsconfig: {
          jsx: "react-jsx",
          module: "CommonJS",
          moduleResolution: "bundler",
          esModuleInterop: true,
          verbatimModuleSyntax: false,
        },
      },
    ],
  },
};
