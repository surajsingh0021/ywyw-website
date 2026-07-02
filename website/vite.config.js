import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// YWYW front-end prototype — front-end only, mock data, no backend.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
});
