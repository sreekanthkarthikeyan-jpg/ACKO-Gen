import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

// The Python app (npm start in the repo root) answers everything that isn't this front end.
const app = process.env.ICON_GEN_APP ?? 'http://127.0.0.1:5800';
const served = ['/api', '/auth', '/admin', '/icongen', '/style03_asset_manifest.json', '/style03_icon_settings.json'];

/** Two things in the ACKO styles that Icon Gen doesn't want:
    - a reduced-motion rule for `*` that ends every transition at once, instead of the short fades in styles/tokens.css
    - Euclid from an outside server. src/umbrella/fonts.css has our own files.
    Runs after Tailwind has put the packages' files together. */
const STOPS_ALL_MOTION = /\*,\s*\*?:{1,2}before,\s*\*?:{1,2}after\s*\{(?:\s*(?:animation|transition)-duration:\s*0?\.01ms\s*!important;?){2}\s*\}/g;
const OUTSIDE_FONT = /@font-face\s*\{[^}]*https?:\/\/[^}]*\}/g;
const trimAcko: Plugin = {
  name: 'trim-acko',
  enforce: 'pre',
  transform: (code, id) => (id.endsWith('/umbrella/acko.css') ? { code: code.replace(OUTSIDE_FONT, '').replace(STOPS_ALL_MOTION, ''), map: null } : undefined),
};

export default defineConfig({
  plugins: [tailwindcss(), trimAcko, react()],
  resolve: {
    alias: {
      '@data': fileURLToPath(new URL('../data', import.meta.url)),
    },
  },
  server: {
    port: 5801,
    strictPort: true,
    fs: { allow: ['.', '../web/icongen/ds', '../data'] },
    proxy: Object.fromEntries(served.map((path) => [path, app])),
  },
});
