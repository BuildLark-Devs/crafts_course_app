import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

const resolvePath = (relative: string): string =>
  fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    // Tests live outside src so that no test helper can be imported by
    // production code; see data-model.md, rule R5.
    include: ['tests/**/*.test.{ts,tsx}'],
  },
  resolve: {
    // Kept identical to the paths in tsconfig.json so an import resolves the
    // same way under the type checker and under the test runner.
    alias: {
      '@/core': resolvePath('./src/core'),
      '@/engine': resolvePath('./src/engine'),
      '@/ui': resolvePath('./src/ui'),
      '@/content': resolvePath('./src/content'),
    },
  },
});
