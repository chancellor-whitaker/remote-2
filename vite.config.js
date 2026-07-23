import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { resolve } from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  build: {
    rollupOptions: {
      external: [
        "@paciolan/remote-component",
        "bootstrap",
        "react",
        "styled-jsx",
      ],
      output: { exports: "named" },
    },
    lib: {
      entry: resolve(__dirname, "src/Remote/index.jsx"),
      fileName: "remote",
      formats: ["cjs"],
    },
    outDir: "wrapper",
  },
  define:
    mode === "production" ? { "process.env.NODE_ENV": '"production"' } : {},
  plugins: [
    react({
      babel: { plugins: ["styled-jsx/babel"] },
    }),
  ],
  server: { open: true },
  base: "",
}));
