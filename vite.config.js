// Vite is the tool that runs our app in the browser while we develop.
// The react plugin lets Vite understand JSX.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
