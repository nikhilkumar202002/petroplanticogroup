import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Folder the site is served from: the domain root (https://petroplanticogroup.com/).
// If it ever moves into a sub-folder, change this (e.g. "/demo/") and update public/.htaccess to match.
const BASE = "/";

export default defineConfig({
  base: BASE,
  plugins: [react(), tailwindcss()],
});
