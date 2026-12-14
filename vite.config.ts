import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/elmonayer-portfolio/",
  plugins: [tanstackRouter({ target: "react" }), react(), tailwindcss()],
  resolve: { tsconfigPaths: true },
});
