import { defineConfig } from 'vite';

export default defineConfig({
    root: process.cwd(),
    publicDir: 'public',
    server: {
        port: 8080,
        open: true
    }
});
