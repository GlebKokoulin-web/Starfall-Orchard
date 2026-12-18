import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  server: {
    port: 5173,
    open: true, // Автоматически открывать браузер
  },
  build: {
    outDir: "dist",
    sourcemap: true,
  },
});
