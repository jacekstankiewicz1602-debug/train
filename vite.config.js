import { defineConfig } from 'vite';

export default defineConfig({
  // This allows the use of a 'Flat' project structure where
  // assets and frames are in the root directory.
  publicDir: './', 
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: './index.html',
        journeys: './journeys.html',
        train: './the-train.html',
        experiences: './experiences.html',
        journal: './journal.html',
        about: './about.html',
        booking: './booking.html'
      }
    }
  }
});
