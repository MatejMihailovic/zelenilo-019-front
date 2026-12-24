import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { imagetools } from "vite-imagetools";

// https://vite.dev/config/
export default defineConfig({
  // imagetools resizes/converts photos at build time, e.g. `photo.jpg?w=480;960&format=webp&as=srcset`
  plugins: [react(), imagetools()],
});
