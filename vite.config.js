import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        journeys: resolve(__dirname, 'journeys.html'),
        theTrain: resolve(__dirname, 'the-train.html'),
        experiences: resolve(__dirname, 'experiences.html'),
        journal: resolve(__dirname, 'journal.html'),
        about: resolve(__dirname, 'about.html'),
        booking: resolve(__dirname, 'booking.html'),
      },
    },
    // Useful for a high-volume asset project
    assetsInlineLimit: 4096,
  },
  server: {
    port: 3000,
  },
});
