# SEO & Google Listing Setup

## What Is Configured

- **Search Metadata & Structured Data** ([index.html](file:///c:/Users/anasa/sih/py/AlwaysBeMine/index.html)):
  - Search-optimized `<title>`, `<meta name="description">`, `<meta name="keywords">`, `robots`, and `theme-color`.
  - Fixed Open Graph `property="og:*"` and Twitter Card tags with a sweet, surprise-safe share preview so sending a link to a partner, crush, friend, or bestie does not spoil the surprise.
  - `schema.org` `WebApplication` JSON-LD and `<noscript>` semantic fallback content for search crawlers.
- **Crawler & PWA Files**:
  - [robots.txt](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/robots.txt) — allows full indexing and points crawlers to `sitemap.xml`.
  - [sitemap.xml](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/sitemap.xml) — lists `/` and `/hash` for Google indexing.
  - [manifest.webmanifest](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/manifest.webmanifest) — web app manifest with icons and theme colors.
- **Dynamic Canonical & Route Titles** ([App.jsx](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/App.jsx), [HashPage.jsx](file:///c:/Users/anasa/sih/py/AlwaysBeMine/src/HashPage.jsx)):
  - Sets `<link rel="canonical">` and `og:url` dynamically to the clean `/` or `/hash` path so custom shared query links never create duplicate-URL issues in Google.
  - Updates `document.title` for `/`, personalized visits, and `/hash`.

## Steps to List on Google

1. **Update Your Live Domain**:
   - Once deployed (for example on Netlify or a custom domain), replace `https://alwaysbemine.netlify.app` in [robots.txt](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/robots.txt) and [sitemap.xml](file:///c:/Users/anasa/sih/py/AlwaysBeMine/public/sitemap.xml) with your exact production URL.
2. **Verify in Google Search Console**:
   - Open [Google Search Console](https://search.google.com/search-console), add your site property, and verify ownership (DNS TXT record or Netlify HTML tag/file).
3. **Submit Sitemap & Request Indexing**:
   - Under **Sitemaps**, submit `sitemap.xml`, then use **URL Inspection** on `/` and `/hash` and click **Request Indexing**.
