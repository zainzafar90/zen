import eslint from "@eslint/js"
import stylistic from "@stylistic/eslint-plugin"
import tseslint from "typescript-eslint"

import houseComments from "../lint/house/house-comments.js"
import webRules from "../lint/house/web-rules.js"

export default tseslint.config(
  { linterOptions: { noInlineConfig: true } },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    plugins: { "@stylistic": stylistic, house: { rules: { comments: houseComments } } },
    rules: {
      "house/comments": "error",
      "@typescript-eslint/ban-ts-comment": ["error", { "ts-expect-error": true }],
      "@typescript-eslint/consistent-type-assertions": ["error", { assertionStyle: "never" }],
      "@typescript-eslint/no-non-null-assertion": "error",
      "no-console": "error",
      "no-nested-ternary": "error",
      "id-denylist": ["error", "temp", "tmp", "obj", "arr", "val", "stuff", "processData", "handleData", "doStuff", "process"],
      curly: ["error", "all"],
      eqeqeq: ["error", "always"],
      "@stylistic/padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "*", next: "return" },
        { blankLine: "always", prev: "*", next: "multiline-block-like" },
        { blankLine: "always", prev: "multiline-block-like", next: "*" },
      ],
    },
  },
  ...webRules,
)
