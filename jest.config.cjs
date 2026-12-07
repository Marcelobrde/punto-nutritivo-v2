module.exports = {
    testEnvironment:
        "jest-environment-jsdom",

    transform: {
        "^.+\\.(js|jsx)$":
            "babel-jest"
    },

    moduleNameMapper: {
        "\\.(css|scss|sass)$":
            "identity-obj-proxy"
    },

    setupFilesAfterEnv: [
        "<rootDir>/jest.setup.js"
    ],

    testMatch: [
        "<rootDir>/src/tests/**/*.test.{js,jsx}"
    ],

    collectCoverageFrom: [
        "src/**/*.{js,jsx}",
        "!src/main.jsx"
    ],

    coverageDirectory:
        "coverage",

    testPathIgnorePatterns: [
        "/node_modules/",
        "/dist/"
    ]
};