/* eslint-env node */
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { createSignedUploadPayload } from "./netlify/functions/sign-upload.js";

function localSignedUploadDevPlugin() {
  return {
    name: "local-cloudinary-sign-upload",
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), "");
      server.middlewares.use("/.netlify/functions/sign-upload", (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Method not allowed" }));
          return;
        }
        const payload = createSignedUploadPayload(env);
        if (!payload) {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Cloudinary credentials not configured" }));
          return;
        }
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(payload));
      });
    },
  };
}

// Refer to this main Documentation - https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), localSignedUploadDevPlugin()],
});
