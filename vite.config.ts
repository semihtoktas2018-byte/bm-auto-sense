import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./", // ✅ Bu kesin olmalı
  plugins: [react()],
  build: {
    outDir: "dist",
    assetsDir: "assets",
  },
});
