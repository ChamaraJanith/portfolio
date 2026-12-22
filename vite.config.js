import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Use "/portfolio/" on GitHub Actions (GitHub Pages), and "/" everywhere else (Vercel, local dev)
  base: process.env.GITHUB_ACTIONS ? "/portfolio/" : "/",
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
          "three-vendor": ["three", "@react-three/fiber", "@react-three/drei"],
          "motion-vendor": ["framer-motion"],
        },
      },
    },
  },
});
