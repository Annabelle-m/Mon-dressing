import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

const APP_NAME = 'Mon Dressing';
const THEME_COLOR = '#6E1F2E';
const BACKGROUND_COLOR = '#FAF3EC';
/** Moteur de détourage (chargé à la demande) : trop lourd pour être mis en cache à l'installation. */
const PRECACHE_IGNORED = ['**/*.wasm', '**/ort*'];

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: { globIgnores: PRECACHE_IGNORED },
      manifest: {
        name: APP_NAME,
        short_name: APP_NAME,
        lang: 'fr',
        display: 'standalone',
        start_url: '/',
        theme_color: THEME_COLOR,
        background_color: BACKGROUND_COLOR,
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
    }),
  ],
});
