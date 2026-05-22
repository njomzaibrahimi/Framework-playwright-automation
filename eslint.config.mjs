import { FlatCompat } from "@eslint/eslintrc";
import eslint from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import jsxA11y from "eslint-plugin-jsx-a11y";
import nodePlugin from "eslint-plugin-n";
import noRelativeImportPaths from "eslint-plugin-no-relative-import-paths";
import pluginReact from "eslint-plugin-react";
import storybook from "eslint-plugin-storybook";
import tailwind from "eslint-plugin-tailwindcss";
import unusedImports from "eslint-plugin-unused-imports";
import globals from "globals";
import tseslint from "typescript-eslint";

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
});

export default tseslint.config(
  { files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"] },
  {
    languageOptions: {
      globals: globals.browser,
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
  },
  {
    ignores: [
      ".next",
      "next.config.js",
      "postcss.config.js",
      "eslint.config.mjs",
      ".yarn",
      "svg",
      "out",
      "dist",
      "mocks",
      "public",
      "cucumber.js",
      "jest.config.mjs",
      "jest.environment.js",
      ".storybook",
    ],
  },
  ...compat.extends("next/core-web-vitals"),
  eslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  pluginReact.configs.flat["jsx-runtime"],
  ...compat.extends("airbnb"),
  ...compat.extends("airbnb/hooks"),
  tseslint.configs.recommendedTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  storybook.configs["flat/recommended"],
  tailwind.configs["flat/recommended"],

  {
    plugins: {
      "no-relative-import-paths": noRelativeImportPaths,
      n: nodePlugin,
      "unused-imports": unusedImports,
    },
    rules: {
      ...jsxA11y.configs.recommended.rules,
      "react/react-in-jsx-scope": "off",
      "react/jsx-props-no-spreading": "off",
      "react/function-component-definition": "off",
      "@typescript-eslint/no-loop-func": "off",
      "react/require-default-props": "off",
      "react/no-array-index-key": "error",
      "@typescript-eslint/no-use-before-define": "off",
      "tailwindcss/no-custom-classname": "error",
      "react/destructuring-assignment": "off",
      "no-console": "error",
      "arrow-body-style": "off",
      "no-await-in-loop": "off",
      "no-bitwise": "off",
      "no-plusplus": "off",
      "no-restricted-syntax": "off",
      "max-classes-per-file": "off",
      "import/prefer-default-export": "off",
      "no-use-before-define": "off",
      "import/no-cycle": "off",
      "no-continue": "off",
      "@typescript-eslint/no-namespace": "off",
      "@typescript-eslint/no-empty-function": "off",
      "@typescript-eslint/require-await": "off",
      "@typescript-eslint/no-floating-promises": "off",
      "@typescript-eslint/prefer-nullish-coalescing": "off",
      "@typescript-eslint/array-type": "off",
      "@typescript-eslint/no-misused-promises": "off",

      "@typescript-eslint/no-unused-vars": "off",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "error",
        {
          vars: "all",
          args: "after-used",
          argsIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
      "no-relative-import-paths/no-relative-import-paths": ["error", { allowSameFolder: true }],
      "n/no-process-env": "error",
    },
    settings: {
      tailwindcss: {
        classRegex: "(c|C)lass(Name)?$",
      },
    },
  },
  {
    // Airbnb typescript support
    rules: {
      "import/extensions": [
        "error",
        "ignorePackages",
        { js: "never", mjs: "never", jsx: "never", ts: "never", tsx: "never" },
      ],
      "react/jsx-filename-extension": ["error", { extensions: [".jsx", ".tsx"] }],

      camelcase: "off",
      "constructor-super": "off",
      "default-param-last": "off",
      "dot-notation": "off",
      "getter-return": "off",
      "import/named": "off",
      "import/no-named-as-default-member": "off",
      "import/no-unresolved": "off",
      "lines-between-class-members": "off",
      "no-array-constructor": "off",
      "no-const-assign": "off",
      "no-dupe-args": "off",
      "no-dupe-class-members": "off",
      "no-dupe-keys": "off",
      "no-empty-function": "off",
      "no-func-assign": "off",
      "no-implied-eval": "off",
      "no-import-assign": "off",
      "no-loop-func": "off",
      "no-loss-of-precision": "off",
      "no-new-func": "off",
      "no-new-symbol": "off",
      "no-obj-calls": "off",
      "no-redeclare": "off",
      "no-return-await": "off",
      "no-setter-return": "off",
      "no-shadow": "off",
      "no-this-before-super": "off",
      "no-throw-literal": "off",
      "no-undef": "off",
      "no-unreachable": "off",
      "no-unsafe-negation": "off",
      "no-unused-expressions": "off",
      "no-unused-vars": "off",
      "no-use-before-define": "off",
      "no-useless-constructor": "off",
      "valid-typeof": "off",
      "prefer-promise-reject-errors": "off",
      "import/no-extraneous-dependencies": [
        "error",
        {
          devDependencies: ["__tests__/**", "playwright/**", "**/*.stories.*"],
          optionalDependencies: false,
        },
      ],

      "@typescript-eslint/default-param-last": "error",
      "@typescript-eslint/dot-notation": "error",
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "variable",
          format: ["camelCase", "PascalCase", "UPPER_CASE"],
        },
        {
          selector: "function",
          format: ["camelCase", "PascalCase"],
        },
        {
          selector: "typeLike",
          format: ["PascalCase"],
        },
      ],
      "@typescript-eslint/no-array-constructor": "error",
      "@typescript-eslint/no-dupe-class-members": "error",
      "@typescript-eslint/no-implied-eval": "error",
      "@typescript-eslint/no-loss-of-precision": "error",
      "@typescript-eslint/no-redeclare": "error",
      "@typescript-eslint/no-shadow": "error",
      "@typescript-eslint/only-throw-error": "error",
      "@typescript-eslint/no-unused-expressions": "error",
      "@typescript-eslint/no-useless-constructor": "error",
      "@typescript-eslint/return-await": "error",
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "react-hook-form",
              importNames: ["useForm"],
              message: "Import 'useForm' from @/hooks/useForm.",
            },
          ],
        },
      ],
    },
  },
  eslintConfigPrettier,
  {
    rules: {
      curly: ["error", "all"],
    },
  },
  {
    files: ["**/*.stories.*"],
    rules: {
      "no-console": "off",
    },
  },
);
