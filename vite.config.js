/* eslint-env node */
import fs from "node:fs";
import path from "node:path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { createSignedUploadPayload } from "./netlify/functions/sign-upload.js";
import { ROUTE_SEO_META, SITE_ORIGIN } from "./src/utils/seoRoutes.js";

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

function escapeHtmlAttr(val) {
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceMetaContent(html, attrName, attrVal, newContent) {
  const escaped = escapeHtmlAttr(newContent);
  const pattern = new RegExp(
    `(<meta\\s+[^>]*${attrName}=["']${attrVal}["'][^>]*content=["'])[^"']*(["'][^>]*>)`,
    "i"
  );
  if (pattern.test(html)) {
    return html.replace(pattern, `$1${escaped}$2`);
  }
  const reversePattern = new RegExp(
    `(<meta\\s+[^>]*content=["'])[^"']*(["'][^>]*${attrName}=["']${attrVal}["'][^>]*>)`,
    "i"
  );
  return html.replace(reversePattern, `$1${escaped}$2`);
}

function perRouteCanonicalHtmlPlugin() {
  return {
    name: "pookietap-route-canonical-html",
    closeBundle() {
      const distDir = path.resolve(process.cwd(), "dist");
      const baseHtmlPath = path.join(distDir, "index.html");
      if (!fs.existsSync(baseHtmlPath)) return;

      const baseHtml = fs.readFileSync(baseHtmlPath, "utf8");
      const outDir = path.join(distDir, "_routes");
      fs.mkdirSync(outDir, { recursive: true });

      Object.entries(ROUTE_SEO_META).forEach(([routePath, meta]) => {
        if (routePath === "/") return;
        const slug = routePath.replace(/^\//, "");
        const canonicalUrl = `${SITE_ORIGIN}${meta.canonicalPath}`;

        let routeHtml = baseHtml
          .replace(
            /<title>[^<]*<\/title>/i,
            `<title>${escapeHtmlAttr(meta.title)}</title>`
          )
          .replace(
            /(<link\s+[^>]*rel=["']canonical["'][^>]*href=["'])[^"']*(["'][^>]*>)/i,
            `$1${escapeHtmlAttr(canonicalUrl)}$2`
          );

        routeHtml = replaceMetaContent(routeHtml, "name", "description", meta.description);
        routeHtml = replaceMetaContent(routeHtml, "property", "og:url", canonicalUrl);
        routeHtml = replaceMetaContent(routeHtml, "property", "og:title", meta.ogTitle);
        routeHtml = replaceMetaContent(
          routeHtml,
          "property",
          "og:description",
          meta.ogDescription
        );
        routeHtml = replaceMetaContent(routeHtml, "name", "twitter:title", meta.ogTitle);
        routeHtml = replaceMetaContent(
          routeHtml,
          "name",
          "twitter:description",
          meta.ogDescription
        );

        if (meta.articleSchema) {
          const schemaTag = `<script type="application/ld+json">${JSON.stringify(
            meta.articleSchema
          )}</script>\n</head>`;
          routeHtml = routeHtml.replace(/<\/head>/i, schemaTag);
        }

        const targetPath = path.join(outDir, `${slug}.html`);
        fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        fs.writeFileSync(targetPath, routeHtml, "utf8");
      });
    },
  };
}

// Refer to this main Documentation - https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), localSignedUploadDevPlugin(), perRouteCanonicalHtmlPlugin()],
});
