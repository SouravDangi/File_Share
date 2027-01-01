import { defineConfig } from "vite";

// In development the React app runs on Vite (5173) and /api calls are
// proxied to the Express server on port 5000.
export default defineConfig({
  // No @vitejs/plugin-react dependency: use esbuild's automatic JSX runtime
  // so component files do not need to import React.
  esbuild: {
    jsx: "automatic",
  },
  server: {
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});
