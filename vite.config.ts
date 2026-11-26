import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { cvPlugin } from "./cv-plugin";

// https://vite.dev/config/
export default defineConfig({
  // Custom domain (donato.vip) serves the site at the root — keep base "/".
  plugins: [react(), tailwindcss(), cvPlugin()],
});
