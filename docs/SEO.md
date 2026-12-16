# SEO & Google Listing Setup (`pookietap.online`)

## What Is Configured

- **Brand & Domain (`PookieTap` / `https://pookietap.online`)**:
  - Updated across [index.html](file:///c:/Users/anasa/sih/py/AlwaysBeMine/index.html), [og-image.png](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/og-image.png), [robots.txt](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/robots.txt), [sitemap.xml](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/sitemap.xml), [manifest.webmanifest](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/manifest.webmanifest), [App.jsx](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/App.jsx), [HashPage.jsx](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/HashPage.jsx), [README.md](file:///c:/Users/anasa/sih/py/AlwaysBeMine/README.md), and [package.json](file:///c:/Users/anasa/sih/py/AlwaysBeMine/package.json).
- **Search Metadata, Social Preview & Schema** ([index.html](file:///c:/Users/anasa/sih/py/AlwaysBeMine/index.html), [og-image.png](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/og-image.png)):
  - Search-optimized `<title>`, `<meta name="description">`, `<meta name="keywords">`, `robots`, `theme-color`, and `<link rel="canonical">`.
  - `1200x630` Open Graph & `summary_large_image` Twitter preview (`https://pookietap.online/og-image.png`) with warm, surprise-safe copy so sharing a link with your partner, crush, friend, or bestie keeps the surprise intact.
  - `schema.org` `WebSite`, `WebApplication`, and `FAQPage` JSON-LD structured data, Google Fonts `preconnect` links, and `<noscript>` fallback content.
- **Crawler, Caching & PWA Files**:
  - [robots.txt](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/robots.txt) & [sitemap.xml](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/sitemap.xml) indexing `https://pookietap.online/` and `https://pookietap.online/hash`.
  - [netlify.toml](file:///c:/Users/anasa/sih/py/AlwaysBeMine/netlify.toml) with immutable `/assets/*` caching (`Cache-Control`), security headers, and proper MIME types for `sitemap.xml` and `manifest.webmanifest`.
- **Canonical Protection & Organic Discovery** ([App.jsx](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/App.jsx)):
  - Dynamically forces `<link rel="canonical">` and `og:url` to `https://pookietap.online/` (or `/hash`) on production so Netlify preview domains and shared query-parameter links consolidate into your main Google listing.
  - Shows a subtle `"Create your link ✨"` link to `/hash` on `/` **only when no recipient name is in the URL**, while keeping personalized surprise links private.

## Steps to List `pookietap.online` on Google

1. **Connect `pookietap.online` to Your Hosting (Netlify)**:
   - Add `pookietap.online` as your custom domain in Netlify and enable HTTPS + redirect `www.pookietap.online` → `pookietap.online`.
2. **Verify in Google Search Console**:
   - Open Google Search Console, add `pookietap.online` as a Domain property (DNS TXT record) or URL prefix (`https://pookietap.online/`).
3. **Submit Sitemap & Request Indexing**:
   - Submit `https://pookietap.online/sitemap.xml` under **Sitemaps**, then inspect `https://pookietap.online/` and `https://pookietap.online/hash` and click **Request Indexing**.
