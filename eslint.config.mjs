import { defineConfig } from 'eslint/config';
import next from 'eslint-config-next/core-web-vitals';

export default defineConfig(next, {
  // Report React Compiler migration work in existing client components.
  rules: {
    'react-hooks/set-state-in-effect': 'warn',
    'react-hooks/refs': 'warn',
  },
});
