import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Folder the site is served from. "/demo/" for https://petroplanticogroup.com/demo/.
// Change to "/" when the site moves to the domain root (and update public/.htaccess to match).
const BASE = "/demo/";

export default defineConfig({
  base: BASE,
  plugins: [react(), tailwindcss()],
});
