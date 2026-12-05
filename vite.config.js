import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import markdownPosts from './plugins/markdown-posts.js';

export default defineConfig({
  plugins: [markdownPosts(), react()],
  // The prerender build bundles these instead of importing them from node_modules.
  ssr: { noExternal: ['gsap', '@gsap/react', 'lenis'] },
});
