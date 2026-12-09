import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import jest from "eslint-plugin-jest";

export default defineConfig([
  globalIgnores(['dist','coverage']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
      files: [
          "src/tests/**/*.test.js",
          "src/tests/**/*.test.jsx"
      ],

      ...jest.configs[
          "flat/recommended"
      ],

      rules: {
          ...jest.configs[
              "flat/recommended"
          ].rules
      }
  }
])
