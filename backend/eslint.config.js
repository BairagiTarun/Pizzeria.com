import js from "@eslint/js";
import globals from "globals";

export default [
  {
    files: ["**/*.js"],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",

      globals: {
        ...globals.node,
      },
    },

    rules: {
      ...js.configs.recommended.rules,

      "eqeqeq": ["error", "always"],
      "curly": ["error", "all"],
      "no-var": "error",
      "prefer-const": "error",

      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "no-shadow": "error",
      "no-redeclare": "error",

      "no-useless-catch": "error",
      "no-return-await": "error",

      "no-console": "off",
    },
  },
];
