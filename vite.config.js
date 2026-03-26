import { defineConfig } from 'vite';

export default defineConfig({
  // We handle assets and frames manually in the package.json build script
  // to maintain the flat structure user preference for local double-clicking.
  publicDir: false, 
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: 'index.html',
        journeys: 'journeys.html',
        train: 'the-train.html',
        experiences: 'experiences.html',
        journal: 'journal.html',
        about: 'about.html',
        booking: 'booking.html'
      }
    }
  }
});
