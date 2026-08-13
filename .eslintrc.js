module.exports = {
  env: { node: true, es2018: true },
  parser: "@typescript-eslint/parser",
  parserOptions: { ecmaVersion: 2018, sourceType: "module" },
  plugins: ["@typescript-eslint", "security", "sonarjs"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:sonarjs/recommended-legacy"
  ],
  rules: {
    "no-unused-vars": "off",
    "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    complexity: ["warn", 15],
    "sonarjs/cognitive-complexity": ["warn", 15],
    "security/detect-eval-with-expression": "error",
    "security/detect-non-literal-require": "warn",
    "security/detect-unsafe-regex": "warn",
    "security/detect-object-injection": "off"
  },
  ignorePatterns: ["dist/", "src/compat/", "frontend/"]
};
