import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  publicDir: "public",
  server: {
    host: "0.0.0.0",
    port: 3000,
    open: false,
    proxy: {
      "/api": "http://localhost:8787"
    },
    watch: {
      usePolling: true,
      interval: 1000
    }
  },
  build: {
    outDir: "dist",
    rollupOptions: {
      output: {
        entryFileNames: "bundle.[hash].js"
      }
    }
  }
});
