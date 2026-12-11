import { defineConfig } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  // A component library has no `pages/` directory for this rule to check against.
  { rules: { '@next/next/no-html-link-for-pages': 'off' } },
]);
