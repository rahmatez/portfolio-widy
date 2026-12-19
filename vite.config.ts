import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // These packages break default-import interop in Node; bundle them for SSR.
  ssr: { noExternal: ["gsap", "react-fast-marquee"] },
  build: {
    rollupOptions: {
      // The SSR build (for prerendering) keeps dependencies external.
      output: isSsrBuild
        ? {}
        : {
            manualChunks: {
              gsap: ["gsap"],
              vendor: ["react", "react-dom"],
            },
          },
    },
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
}));
