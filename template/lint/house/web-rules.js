import { effectImports, effectProperties } from "./no-effects.js";
import screenStates from "./screen-states.js";

const namedExports = {
  meta: { type: "problem", schema: [] },
  create: (context) => ({
    ExportDefaultDeclaration(node) {
      context.report({ node, message: "Use a named export." });
    },
  }),
};

const FETCH = "Call the API from data/*.requests.ts, then use it through a query.";
const PURE = "Rule files are pure: pass the value in as an argument.";

const BOOLEAN_NAME = "Name a yes/no function is, has, can or should.";
const UNNAMED = "[id.name!=/^(is|has|can|should)[A-Z]/]";
const BOOLEAN_SYNTAX = [
  { selector: `FunctionDeclaration${UNNAMED}[returnType.typeAnnotation.type='TSBooleanKeyword']`, message: BOOLEAN_NAME },
  { selector: `VariableDeclarator${UNNAMED}[init.returnType.typeAnnotation.type='TSBooleanKeyword']`, message: BOOLEAN_NAME },
];

const BANNED_SYNTAX = [
  ...BOOLEAN_SYNTAX,
  {
    selector: "JSXOpeningElement[name.name='img']:not(:has(JSXAttribute[name.name='alt']))",
    message: "Give the image alt text, or alt='' if it is decoration.",
  },
  { selector: "JSXAttribute[name.name='style']", message: "Style with CSS classes and variables, not inline." },
  { selector: "CatchClause:not([param])", message: "Name the error, then handle or rethrow it." },
  {
    selector: "JSXOpeningElement[name.name=/^(div|span|li|p)$/] > JSXAttribute[name.name='onClick']",
    message: "Use <button> for actions and <a> for links, so the keyboard works.",
  },
  {
    selector: "JSXAttribute[name.name='key'] Identifier[name=/^(index|idx|i)$/]",
    message: "Use a stable id from the data as the key.",
  },
  {
    selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
    message: "Render text as children; React escapes it.",
  },
  {
    selector: "CallExpression[callee.name='useState'] MemberExpression[property.name='data']",
    message: "Do not copy server data into state. Read it from the query.",
  },
];

const STATE_SYNTAX = [
  {
    selector: "BinaryExpression[operator=/^[!=]=/][right.type='Literal'][right.raw=/^.[a-z_]+.$/]:matches([left.name=/^(status|state)$/], [left.property.name=/^(status|state)$/])",
    message: "Decide states in a <domain>.machine.ts and ask it, not by comparing strings here.",
  },
];

const CLOCK = "Keep the clock out of components: read it in a .ts hook or store.";
const RENDER_CLOCK = [
  { selector: "NewExpression[callee.name='Date'][arguments.length=0]", message: CLOCK },
  { selector: "MemberExpression[object.name='Date'][property.name='now']", message: CLOCK },
  { selector: "MemberExpression[object.name='Math'][property.name='random']", message: CLOCK },
];

const FOCUSED = {
  selector: "MemberExpression[object.name=/^(it|test|describe)$/][property.name=/^(only|skip|todo)$/]",
  message: "Run every test. Remove only, skip and todo.",
};

const NO_MOCKS = { regex: "(mock|fixture|stub)", message: "No fake data in app code. Stub the request in the test." };
const NO_SIDEWAYS = {
  regex: "^(\\.\\./(?!\\.\\./)|.*features/)",
  message: "Features do not import each other. Move the shared part to data/ or a named shared module.",
};
const NO_UPWARD = { regex: "features/", message: "data/ must not depend on a feature. Pass the value in." };
const PURE_ONLY = { regex: "^(react|@tanstack)|\\.(requests|queries)$", message: PURE };

const imports = (...patterns) => ["error", { paths: [effectImports], patterns }];
const globals = (names, message) => names.map((name) => ({ name, message }));

export default [
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": imports(NO_MOCKS),
      "no-restricted-properties": [
        "error",
        ...effectProperties,
        ...["window", "globalThis"].map((object) => ({ object, property: "fetch", message: FETCH })),
      ],
      "no-restricted-globals": ["error", ...globals(["fetch"], FETCH)],
      "no-restricted-syntax": ["error", ...BANNED_SYNTAX, ...STATE_SYNTAX],
    },
  },
  { files: ["**/*.tsx"], rules: { "no-restricted-syntax": ["error", ...BANNED_SYNTAX, ...STATE_SYNTAX, ...RENDER_CLOCK] } },
  { files: ["**/*.machine.ts"], rules: { "no-restricted-syntax": ["error", ...BANNED_SYNTAX] } },
  { files: ["**/*.tsx"], ignores: ["**/*.test.tsx"], rules: { "no-magic-numbers": ["error", { ignore: [0, 1] }] } },
  {
    files: ["**/*.screen.tsx"],
    plugins: { screen: { rules: { states: screenStates } } },
    rules: { "screen/states": "error" },
  },
  { files: ["**/features/**/*.{ts,tsx}"], rules: { "no-restricted-imports": imports(NO_MOCKS, NO_SIDEWAYS) } },
  { files: ["**/data/**/*.ts"], rules: { "no-restricted-imports": imports(NO_MOCKS, NO_UPWARD) } },
  {
    files: ["**/data/**/*.requests.ts"],
    rules: {
      "no-restricted-globals": "off",
      "no-restricted-syntax": [
        "error",
        {
          selector: "CallExpression[callee.name='fetch']:not(:has(Property[key.name='signal']))",
          message: "Give every request a timeout: signal: AbortSignal.timeout(ms).",
        },
      ],
    },
  },
  /* tests may import their own stubs */
  {
    files: ["**/*.test.{ts,tsx}"],
    rules: {
      "no-restricted-imports": imports(),
      "no-restricted-syntax": ["error", ...BANNED_SYNTAX, ...STATE_SYNTAX, FOCUSED],
    },
  },
  {
    files: ["apps/*/src/**/*.{ts,tsx}", "lint/examples/**/*.{ts,tsx}"],
    ignores: ["**/*.test.{ts,tsx}"],
    plugins: { exports: { rules: { named: namedExports } } },
    rules: { "exports/named": "error" },
  },
  {
    files: ["**/*.rules.ts"],
    rules: {
      "no-restricted-imports": imports(NO_MOCKS, NO_SIDEWAYS, PURE_ONLY),
      "no-restricted-globals": ["error", ...globals(["fetch", "window", "document", "localStorage"], PURE)],
      "no-restricted-syntax": ["error", ...BANNED_SYNTAX, ...STATE_SYNTAX, ...RENDER_CLOCK.map((rule) => ({ ...rule, message: PURE }))],
    },
  },
];
