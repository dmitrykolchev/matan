import fs from 'node:fs';
import { defineConfig } from 'vitest/config';

function vitestLitCssPlugin() {
  return {
    name: 'vitest-lit-css',
    enforce: 'pre' as const,
    load(id: string) {
      const clean = id.split('?')[0];
      if (!clean.endsWith('.css')) return null;
      if (clean.includes('node_modules')) {
        return 'export default "";';
      }
      const css = fs.readFileSync(clean, 'utf8');
      return `import { unsafeCSS } from 'lit';\nexport default unsafeCSS(${JSON.stringify(css)});\n`;
    },
  };
}

export default defineConfig({
  plugins: [vitestLitCssPlugin()],
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
    setupFiles: ['tests/ui/setup.ts'],
  },
});
