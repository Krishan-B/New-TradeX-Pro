module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
    // point to both tsconfig files so the resolver and types work in monorepo-like setups
    project: ['./tsconfig.json', './tsconfig.node.json'],
    tsconfigRootDir: __dirname,
    extraFileExtensions: ['.cjs'],
  },
  env: {
    browser: true,
    node: true,
    es2021: true,
  },
  plugins: ['@typescript-eslint', 'react', 'react-hooks', 'import'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:import/errors',
    'plugin:import/warnings',
    'plugin:import/typescript',
    'prettier',
  ],
  settings: {
    react: { version: 'detect' },
    'import/resolver': {
      // Use the Node resolver (with TypeScript extensions) to avoid native optional
      // binding issues from some versions of the typescript import resolver.
      // If you prefer the typescript resolver, reinstall or pin a compatible
      // version of `eslint-import-resolver-typescript` that doesn't require the
      // native binding on your platform.
      node: { extensions: ['.js', '.jsx', '.ts', '.tsx'] },
    },
  },
  rules: {
    // Project-specific rule customizations
    'react/react-in-jsx-scope': 'off',
    // allow common JSX punctuation without forcing HTML entities
    'react/no-unescaped-entities': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-explicit-any': 'off',
    // relax some strict react-hooks checks used in the codebase
    'react-hooks/purity': 'off',
    'react-hooks/immutability': 'off',
    // performance / safety
    'import/no-cycle': 'error',
    'react/jsx-uses-react': 'off',
    // skip very costly rules for large files in this project
    '@typescript-eslint/no-misused-promises': 'off',
    '@typescript-eslint/await-thenable': 'off',
  },
};
