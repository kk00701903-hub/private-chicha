import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import { componentTagger } from 'lovable-tagger';

export default defineConfig(({ command, mode }) => ({
  base: command === 'build' ? '/private-chicha/' : '/',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
  plugins: [
    tailwindcss(),
    react(),
    mode === 'development' && componentTagger(),
  ].filter(Boolean),
}));
