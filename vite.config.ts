import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // Автоматически обновлять service worker, когда есть новая версия
      registerType: 'autoUpdate',
      manifest: {
        start_url: '/',

        theme_color: '#8936FF',
        background_color: '#2EC6FE',
        icons: [
          { purpose: 'maskable', sizes: '512x512', src: 'icon512_maskable.png', type: 'image/png' },
          { purpose: 'any', sizes: '512x512', src: 'icon512_rounded.png', type: 'image/png' },
        ],
        screenshots: [
          {
            src: '/screenshots/desktop.png',
            type: 'image/png',
            sizes: '1920x944',
            form_factor: 'wide',
          },
          {
            src: '/screenshots/mobile.png',
            type: 'image/png',
            sizes: '376x834',
            form_factor: 'narrow',
          },
        ],
        orientation: 'any',
        display: 'standalone',
        dir: 'ltr',
        lang: 'ru',
        name: 'Test PWA',
        short_name: 'PWA',
      },
    }),
  ],
});
