import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Folder the site is served from: the domain root (https://petroplanticogroup.com/).
// If it ever moves into a sub-folder, change this (e.g. "/demo/") and update public/.htaccess to match.
const BASE = "/";

export default defineConfig({
  base: BASE,
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Keep third-party libraries in their own cached files, separate from site code.
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (/[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) return "react";
          if (id.includes("gsap")) return "gsap";
          if (id.includes("react-icons")) return "icons";
        },
      },
    },
  },
});
