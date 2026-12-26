import { defineConfig, type Plugin } from 'vite';
import fs from 'fs';
import path from 'path';

// Same plugin as BusinessUI: every .css import becomes a lit CSSResult built with
// unsafeCSS, so web components keep their styles inside the shadow root.
function litCssPlugin(): Plugin {
  const VIRTUAL_PREFIX = '\0lit-css:';
  return {
    name: 'vite-plugin-lit-css',
    enforce: 'pre',
    async resolveId(source: string, importer?: string) {
      if (
        source.endsWith('.css') &&
        !source.endsWith('index.css') &&
        !source.includes('html-proxy') &&
        importer
      ) {
        const cleanImporter = importer.startsWith(VIRTUAL_PREFIX)
          ? importer.slice(VIRTUAL_PREFIX.length).replace(/\.js$/, '')
          : importer;
        const resolved = await this.resolve(source, cleanImporter, { skipSelf: true });
        if (resolved && !resolved.external) {
          return VIRTUAL_PREFIX + resolved.id + '.js';
        }
      }
      return null;
    },
    load(id: string) {
      if (id.startsWith(VIRTUAL_PREFIX)) {
        const filePath = id.slice(VIRTUAL_PREFIX.length).replace(/\.js$/, '').split('?')[0];
        if (fs.existsSync(filePath)) {
          const cssCode = fs.readFileSync(filePath, 'utf-8');
          const shadowScrollbars = `
* { scrollbar-width: thin; scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track); }
*::-webkit-scrollbar { width: 8px; height: 8px; }
*::-webkit-scrollbar-track { background: var(--scrollbar-track); }
*::-webkit-scrollbar-thumb { background-color: var(--scrollbar-thumb); border-radius: 4px; border: 2px solid var(--scrollbar-track); }
*::-webkit-scrollbar-thumb:hover { background-color: var(--scrollbar-thumb-hover); }
*::-webkit-scrollbar-corner { background: var(--scrollbar-track); }
`;
          return {
            code: `import { unsafeCSS } from 'lit';\nconst styles = unsafeCSS(${JSON.stringify(cssCode + shadowScrollbars)});\nexport default styles;\n`,
            map: { mappings: '' },
          };
        }
      }
      return null;
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [litCssPlugin()],
    esbuild: {
      target: 'es2022' as const,
      tsconfigRaw: {
        compilerOptions: {
          experimentalDecorators: true,
          useDefineForClassFields: false,
        },
      },
    },
    build: {
      target: 'es2022' as const,
      rollupOptions: {
        output: {
          manualChunks: undefined,
        },
      },
    },
    server: {
      host: '127.0.0.1',
      port: 3101,
      allowedHosts: true,
      // cargo locks its build artifacts while compiling; watching them
      // spams EBUSY watcher errors on Windows
      watch: {
        ignored: ['**/src-tauri/target/**'],
      },
      // dev mode: the renderer is served by vite, the file API by server.js
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:3110',
          changeOrigin: true,
        },
      },
    },
    preview: {
      host: '127.0.0.1',
      port: 3102,
    },
  };
});
