import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import path from "path"; // <-- You need to import 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  // Add this 'resolve' section
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
