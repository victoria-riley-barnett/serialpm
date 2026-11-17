import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  // Project Pages are served from https://victoria-riley-barnett.github.io/serialpm/.
  base: "/serialpm/",
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
});
