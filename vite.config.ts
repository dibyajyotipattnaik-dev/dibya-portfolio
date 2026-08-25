import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
  // Pure static site — HTML/CSS/JS served from root + public/
  server: {
    fs: {
      strict: false,
    },
  },
});
