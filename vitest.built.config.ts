import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const resolvePath = (relative: string): string =>
  fileURLToPath(new URL(relative, import.meta.url));

/**
 * The gate that reads the built output.
 *
 * `tests/built` is excluded from the default run because it needs `npm run build` to have happened
 * first. It gets its own configuration rather than a skip inside the tests, so that a missing
 * `out/` directory fails loudly instead of quietly passing. Run it with `npm run check:built`,
 * which builds first.
 *
 * Declared standalone rather than merged from `vitest.config.ts`: `mergeConfig` concatenates
 * `include`, so merging would have run the whole suite here in a Node environment.
 */
export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    include: ['tests/built/**/*.test.ts'],
  },
  resolve: {
    alias: {
      '@/core': resolvePath('./src/core'),
      '@/engine': resolvePath('./src/engine'),
      '@/ui': resolvePath('./src/ui'),
      '@/content': resolvePath('./src/content'),
    },
  },
});
