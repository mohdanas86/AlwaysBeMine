# SEO & Google Listing Setup

## What Is Configured

- **Search Metadata, Social Preview & Schema** ([index.html](file:///c:/Users/anasa/sih/py/AlwaysBeMine/index.html), [og-image.png](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/og-image.png)):
  - Search-optimized `<title>`, `<meta name="description">`, `<meta name="keywords">`, `robots`, `theme-color`, and `<link rel="canonical">`.
  - `1200x630` Open Graph & `summary_large_image` Twitter preview (`og-image.png`) with warm, surprise-safe copy so sharing a link with your partner, crush, friend, or bestie keeps the surprise intact.
  - `schema.org` `WebApplication` + `FAQPage` JSON-LD structured data, Google Fonts `preconnect` hints, and `<noscript>` fallback content.
- **Crawler, Caching & PWA Files**:
  - [robots.txt](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/robots.txt) & [sitemap.xml](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/sitemap.xml) indexing `/` and `/hash`.
  - [manifest.webmanifest](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/manifest.webmanifest) for installable PWA metadata.
  - [netlify.toml](file:///c:/Users/anasa/sih/py/AlwaysBeMine/netlify.toml) with immutable `/assets/*` caching (`Cache-Control`), security headers, and proper MIME types for `sitemap.xml` and `manifest.webmanifest`.
- **Organic Discovery & Core Web Vitals** ([App.jsx](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/App.jsx), [HashPage.jsx](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/HashPage.jsx)):
  - Shows a subtle `"Create your link ✨"` link to `/hash` on `/` **only when no recipient name is in the URL**, so Google crawlers and organic search visitors can create their own share link while personalized surprise links stay private and uncluttered.
  - Dynamically updates `<link rel="canonical">`, `og:url`, `<meta name="description">`, and `document.title` per route, and sets `fetchPriority="high"` + explicit `width`/`height` on the hero GIFs.

## Steps to List on Google

1. **Update Your Live Domain**:
   - Once deployed (for example on Netlify or a custom domain), replace `https://alwaysbemine.netlify.app` in [index.html](file:///c:/Users/anasa/sih/py/AlwaysBeMine/index.html), [robots.txt](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/robots.txt), and [sitemap.xml](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/sitemap.xml) with your exact production URL.
2. **Verify in Google Search Console**:
   - Open Google Search Console, add your domain/URL prefix property, and verify ownership.
3. **Submit Sitemap & Request Indexing**:
   - Submit `sitemap.xml` under **Sitemaps**, then inspect `/` and `/hash` and click **Request Indexing**.
