import {defineConfig} from 'vite';
import {fileURLToPath} from 'node:url';
// Independent HTML entries, not a single-page hash router.
export default defineConfig({
  appType: 'mpa',
  build: {
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL('./index.html', import.meta.url)),
        login: fileURLToPath(new URL('./login.html', import.meta.url)),
        map: fileURLToPath(new URL('./map.html', import.meta.url)),
        connections: fileURLToPath(new URL('./connections.html', import.meta.url)),
      },
    },
  },
});
