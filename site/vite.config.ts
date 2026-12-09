import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Build config for the public marketing site.
 *
 * This is a separate app from client/ (the clinic-facing dashboard): it ships
 * no API client, no auth and no patient data, so it can be served as static
 * files from GitHub Pages.
 *
 * BASE_PATH lets the same config serve a project page (/dr-zaid-homeocare/), a
 * custom domain (/), and local preview.
 */
export default defineConfig({
  base: process.env.BASE_PATH ?? '/dr-zaid-homeocare/',
  plugins: [react()],
  build: { outDir: 'dist', emptyOutDir: true },
});
