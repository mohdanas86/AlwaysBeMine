import { BLOG_AUTHOR, BLOG_POSTS } from "../data/blogPosts.js";

export const SITE_ORIGIN = "https://pookietap.online";

export const ROUTE_SEO_META = {
  "/": {
    canonicalPath: "/",
    title: "PookieTap: Free Cute Cat Proposal and Surprise Links",
    description:
      "Send a free cute cat proposal, birthday keepsake, or personalized pookie link with no login. Share easily on WhatsApp, Instagram DM, or SMS.",
    ogTitle: "PookieTap: Free Cute Cat Proposal and Surprise Links",
    ogDescription:
      "Create a free personalized proposal link or interactive birthday keepsake with photos and music, ready for WhatsApp and Instagram.",
  },
  "/proposal": {
    canonicalPath: "/proposal",
    title: "Free Cute Cat Proposal Link With Music | PookieTap",
    description:
      "Ask your crush or partner out with a cute cat yes-or-no proposal link featuring romantic music, playful reactions, and quick WhatsApp replies.",
    ogTitle: "Hey, I Have Something to Ask You",
    ogDescription:
      "I put together a sweet little page just for you. Open this when you have a free minute.",
  },
  "/birthday": {
    canonicalPath: "/birthday",
    title: "Interactive Birthday Surprise Link and Keepsake | PookieTap",
    description:
      "Send a free birthday keepsake with a love timer, flip cards, Polaroid photos, love letter, candle cake, sky lanterns, and music. No login needed.",
    ogTitle: "Happy Birthday! I Made a Surprise Keepsake for You",
    ogDescription:
      "Open your interactive birthday card with memories, a private letter, candles to blow out, and a playlist made for you.",
  },
  "/hash": {
    canonicalPath: "/hash",
    title: "Free Personalized Surprise Link Maker | PookieTap",
    description:
      "Create a custom-name proposal or birthday link in seconds with no login. Copy and share your surprise on WhatsApp, Instagram DM, or SMS.",
    ogTitle: "Free Personalized Surprise Link Maker | PookieTap",
    ogDescription:
      "Type their name, pick an occasion, and get a free shareable surprise link in seconds with no sign-up.",
  },
  "/about": {
    canonicalPath: "/about",
    title: "About PookieTap | Free Surprise & Proposal Link Creator",
    description:
      "Learn how PookieTap (pookietap.online) lets you send free cute cat proposals and birthday keepsakes with zero login or trackers.",
    ogTitle: "About PookieTap | Free Surprise & Proposal Link Creator",
    ogDescription:
      "PookieTap is a free, zero-login platform created by Anas Alam for cute proposal links and birthday keepsake cards.",
  },
  "/privacy": {
    canonicalPath: "/privacy",
    title: "Privacy Policy | PookieTap",
    description:
      "Read the PookieTap privacy policy. No accounts, no ad trackers, and custom names stay inside the share link URL you generate.",
    ogTitle: "Privacy Policy | PookieTap",
    ogDescription:
      "How PookieTap handles custom link names, optional birthday photos, and your privacy.",
  },
  "/terms": {
    canonicalPath: "/terms",
    title: "Terms of Use | PookieTap",
    description:
      "Simple personal-use guidelines and terms for creating and sharing proposal and birthday surprise links on PookieTap.",
    ogTitle: "Terms of Use | PookieTap",
    ogDescription:
      "Personal greeting guidelines and terms of use for PookieTap (pookietap.online).",
  },
  "/contact": {
    canonicalPath: "/contact",
    title: "Contact PookieTap & Creator Support",
    description:
      "Contact Anas Alam for PookieTap support, feedback, bug reports, or privacy requests for pookietap.online.",
    ogTitle: "Contact PookieTap & Creator Support",
    ogDescription:
      "Official contact details and support information for PookieTap (pookietap.online).",
  },
  "/blog": {
    canonicalPath: "/blog",
    title: "PookieTap Blog: Proposal, Love Letter & Birthday Link Ideas",
    description:
      "Practical guides on asking your crush out on WhatsApp, cute birthday surprise links, short love letters, and the running No button trend.",
    ogTitle: "PookieTap Blog: Proposal, Love Letter & Birthday Link Ideas",
    ogDescription:
      "Human-written guides and creative ideas for sending thoughtful proposal and birthday links.",
  },
  ...Object.fromEntries(
    BLOG_POSTS.map((post) => [
      post.path,
      {
        canonicalPath: post.path,
        title: post.seoTitle,
        description: post.description,
        ogTitle: post.seoTitle,
        ogDescription: post.description,
        articleSchema: {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          keywords: post.keywords.join(", "),
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${SITE_ORIGIN}${post.path}`,
          },
          author: {
            "@type": "Person",
            name: BLOG_AUTHOR.name,
            url: BLOG_AUTHOR.url,
          },
          publisher: {
            "@type": "Organization",
            name: "PookieTap",
            url: SITE_ORIGIN,
          },
        },
      },
    ])
  ),
};
