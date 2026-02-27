import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const resolveHttpsConfig = (root: string) => {
  const keyPath = path.resolve(root, 'certs', 'localhost-key.pem');
  const certPath = path.resolve(root, 'certs', 'localhost.pem');

  if (!fs.existsSync(keyPath) || !fs.existsSync(certPath)) {
    return undefined;
  }

  return {
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certPath),
  };
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const isGithubPages = env.VITE_GH_PAGES === 'true';
  const pagesRepo = env.VITE_GH_PAGES_REPO || 'fundament-pro-frontend';
  const useHttps = env.VITE_FRONT_HTTPS === 'true';
  const httpsConfig = useHttps ? resolveHttpsConfig(process.cwd()) : undefined;

  const base = isGithubPages ? `/${pagesRepo}/` : '/';

  return {
    base,
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['images/default-soil.jpg'],
        manifest: {
          name: 'FundamentPro',
          short_name: 'FundPro',
          description: 'Сервис подбора грунтов и параметров свайного фундамента',
          theme_color: '#ff6b35',
          background_color: '#ffffff',
          display: 'standalone',
          scope: base,
          start_url: base,
          icons: [
            {
              src: 'pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,jpeg,json}'],
          runtimeCaching: [
            {
              urlPattern: /\/api\//,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'api-cache',
                expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 },
              },
            },
            {
              urlPattern: /\/videos\//,
              handler: 'CacheFirst',
              options: {
                cacheName: 'video-cache',
                expiration: { maxEntries: 5, maxAgeSeconds: 60 * 60 * 24 * 7 },
              },
            },
          ],
        },
      }),
    ],
    server: {
      host: true,
      https: httpsConfig,
      proxy: {
        '/api': {
          target: `${env.VITE_BACK_SCHEME || 'http'}://${env.VITE_BACK_HOST || '127.0.0.1'}:${env.VITE_BACK_PORT || '8000'}`,
          changeOrigin: true,
          secure: false,
        },
        '/minio': {
          target: `${env.VITE_MINIO_SCHEME || 'http'}://${env.VITE_MINIO_HOST || '127.0.0.1'}:${env.VITE_MINIO_PORT || '9000'}`,
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/minio/, ''),
        },
      },
    },
  };
});
