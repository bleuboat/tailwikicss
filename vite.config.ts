import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  plugins: [tailwindcss()],
  resolve: {
    alias: {
      react: path.resolve(import.meta.dirname, "./node_modules/preact/compat/"),
      "react/jsx-runtime": path.resolve(import.meta.dirname, "./node_modules/preact/jsx-runtime"),
      "react-dom": path.resolve(import.meta.dirname, "./node_modules/preact/compat/"),
      "react-dom/*": path.resolve(import.meta.dirname, "./node_modules/preact/compat/*"),
    },
  },
});
