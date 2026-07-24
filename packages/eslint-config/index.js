const js = require("@eslint/js");
const tseslint = require("typescript-eslint");
const globals = require("globals");

// Shared rule overrides applied to every preset. `_`-prefixed identifiers are
// treated as intentionally unused (an existing convention in the codebase).
const customRules = {
  rules: {
    "@typescript-eslint/no-unused-vars": [
      "error",
      {
        argsIgnorePattern: "^_",
        varsIgnorePattern: "^_",
        caughtErrorsIgnorePattern: "^_",
      },
    ],
  },
};

module.exports = {
  base: [js.configs.recommended, ...tseslint.configs.recommended, customRules],
  react: [
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
      languageOptions: {
        globals: globals.browser,
      },
    },
    customRules,
  ],
  node: [
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
      languageOptions: {
        globals: globals.node,
      },
    },
    customRules,
  ],
};
