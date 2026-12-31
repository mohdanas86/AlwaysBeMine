import { useEffect, useState } from "react";
import {
  BsArrowLeft,
  BsArrowRight,
  BsBook,
  BsClock,
  BsPersonHeart,
  BsTag,
  BsCalendarEvent,
} from "react-icons/bs";
import { SiteHeader, SiteFooter } from "./components/SiteChrome.jsx";
import {
  BLOG_AUTHOR,
  BLOG_POSTS,
  getBlogPostBySlug,
  getRelatedPosts,
} from "./data/blogPosts.js";
import { ROUTE_SEO_META, SITE_ORIGIN } from "./utils/seoRoutes.js";

const BODY_FONT = { fontFamily: "Inter, system-ui, -apple-system, sans-serif" };
const HEADING_FONT = { fontFamily: "'Playfair Display', Georgia, serif" };

function BlogIndexView() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", ...new Set(BLOG_POSTS.map((post) => post.category))];
  const sortedPosts = [...BLOG_POSTS].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
  const visiblePosts =
    selectedCategory === "All"
      ? sortedPosts
      : sortedPosts.filter((post) => post.category === selectedCategory);

  useEffect(() => {
    document.title = ROUTE_SEO_META["/blog"].title;
  }, []);

  return (
    <div
      className="relative z-10 min-h-screen w-full max-w-full overflow-x-hidden flex flex-col px-3 sm:px-4 pt-3 sm:pt-5 pb-8 sm:pb-10 text-[#2d1019]"
      style={BODY_FONT}
    >
      <SiteHeader activePath="/blog" />

      <main className="flex-1 w-full">
        <div className="w-full max-w-4xl mx-auto space-y-5 sm:space-y-6">
          {/* Clean, compact Blog Hub Header */}
          <section className="rounded-3xl bg-white/95 backdrop-blur-md border border-rose-200/90 shadow-[0_14px_38px_-16px_rgba(159,18,57,0.22)] px-5 py-6 sm:px-9 sm:py-8 text-center flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-rose-50 text-[#9f1239] border border-rose-200 mb-3">
              <BsBook size={12} />
              <span>PookieTap Blog</span>
            </span>

            <h1
              className="text-2xl sm:text-4xl font-bold text-[#2d1019] leading-[1.2] tracking-tight mb-2.5 max-w-2xl"
              style={HEADING_FONT}
            >
              Guides for Proposals, Letters &amp; Birthday Surprises
            </h1>

            <p className="text-[15px] sm:text-base text-[#4d1c2c] max-w-[60ch] leading-[1.6] mb-5">
              Practical, honest tips written by {BLOG_AUTHOR.name} to help you ask someone out
              warmly, build personal birthday links, and write notes worth keeping.
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[38px] px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${
                      active
                        ? "bg-[#be123c] text-white border-[#be123c] shadow-sm"
                        : "bg-white text-[#6e1f3a] border-rose-200 hover:bg-rose-50"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Article Cards Grid */}
          <section
            aria-label="Blog articles"
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {visiblePosts.map((post) => (
              <article
                key={post.slug}
                className="rounded-2xl bg-white/95 backdrop-blur-md border border-rose-200/90 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all p-5 sm:p-6 flex flex-col justify-between min-w-0"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-[#9f1239] border border-rose-200">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6e1f3a]">
                      <BsClock size={12} />
                      <span>{post.readingTime}</span>
                    </span>
                  </div>

                  <h2
                    className="text-xl sm:text-[22px] font-bold text-[#2d1019] leading-[1.28] mb-2.5 break-words"
                    style={HEADING_FONT}
                  >
                    <a
                      href={post.path}
                      className="hover:text-[#9f1239] transition-colors"
                    >
                      {post.title}
                    </a>
                  </h2>

                  <p className="text-[15px] text-[#4d1c2c] leading-[1.6] mb-4">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-rose-100">
                  <time
                    dateTime={post.publishedAt}
                    className="text-xs font-medium text-[#6e1f3a]"
                  >
                    {post.displayDate}
                  </time>
                  <a
                    href={post.path}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9f1239] hover:text-[#2d1019] transition-colors shrink-0"
                  >
                    <span>Read Guide</span>
                    <BsArrowRight size={14} />
                  </a>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>

      <SiteFooter activePath="/blog" />
    </div>
  );
}

function BlogArticleView({ post }) {
  const related = getRelatedPosts(post.slug, 2);

  useEffect(() => {
    document.title = post.seoTitle;

    const schemaId = "pookietap-article-schema";
    let scriptEl = document.getElementById(schemaId);
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = schemaId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }

    scriptEl.textContent = JSON.stringify({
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
    });

    return () => {
      const existing = document.getElementById(schemaId);
      if (existing) existing.remove();
    };
  }, [post]);

  return (
    <div
      className="relative z-10 min-h-screen w-full max-w-full overflow-x-hidden flex flex-col px-3 sm:px-4 pt-3 sm:pt-5 pb-8 sm:pb-10 text-[#2d1019]"
      style={BODY_FONT}
    >
      <SiteHeader activePath="/blog" />

      <main className="flex-1 w-full">
        <article className="w-full max-w-3xl mx-auto space-y-5">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb">
            <a
              href="/blog"
              className="inline-flex items-center gap-1.5 min-h-[38px] text-sm font-semibold text-[#6e1f3a] hover:text-[#2d1019] bg-white/95 backdrop-blur-md border border-rose-200 rounded-full px-4 py-1.5 shadow-sm transition-colors"
            >
              <BsArrowLeft size={14} />
              <span>All Guides</span>
            </a>
          </nav>

          {/* Unified Clean Article Surface (not bulky double-stacked cards) */}
          <div className="rounded-3xl bg-white/96 backdrop-blur-md border border-rose-200/90 shadow-[0_14px_38px_-16px_rgba(159,18,57,0.2)] px-5 py-6 sm:px-10 sm:py-9">
            <header className="pb-6 mb-6 border-b border-rose-200/80 space-y-3.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#6e1f3a]">
                <span className="px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-[#9f1239]">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <BsClock size={12} />
                  <span>{post.readingTime}</span>
                </span>
                <span aria-hidden="true">•</span>
                <time
                  dateTime={post.publishedAt}
                  className="inline-flex items-center gap-1"
                >
                  <BsCalendarEvent size={11} />
                  <span>{post.displayDate}</span>
                </time>
              </div>

              <h1
                className="text-2xl sm:text-[2.25rem] font-bold text-[#2d1019] leading-[1.2] tracking-tight break-words"
                style={HEADING_FONT}
              >
                {post.title}
              </h1>

              <p className="text-base sm:text-[1.125rem] text-[#4d1c2c] leading-[1.6] max-w-[65ch]">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1 text-sm text-[#4d1c2c]">
                <BsPersonHeart className="text-[#be123c] shrink-0" size={15} />
                <span>
                  By{" "}
                  <a
                    href={BLOG_AUTHOR.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#9f1239] underline decoration-rose-300 underline-offset-2 hover:text-[#2d1019]"
                  >
                    {BLOG_AUTHOR.name}
                  </a>{" "}
                  <span className="text-[#6e1f3a]">• {BLOG_AUTHOR.role}</span>
                </span>
              </div>
            </header>

            {/* Scannable, comfortable reading column (65ch measure, 1.7 line-height) */}
            <div className="space-y-7 max-w-[65ch]">
              {post.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2
                    className="text-xl sm:text-[1.6rem] font-bold text-[#2d1019] leading-[1.28] break-words"
                    style={HEADING_FONT}
                  >
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((para) => (
                    <p
                      key={para}
                      className="text-base sm:text-[1.0625rem] text-[#2d1019] leading-[1.7]"
                    >
                      {para}
                    </p>
                  ))}

                  {section.list && (
                    <ul className="space-y-2.5 rounded-2xl bg-[#fff5f8] border border-rose-200/80 px-4 py-4 sm:px-5">
                      {section.list.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[15px] sm:text-base text-[#2d1019] leading-[1.65]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#be123c] shrink-0"
                          />
                          <span className="min-w-0 break-words">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.cta && (
                    <div className="mt-3 rounded-2xl bg-[#fff5f8] border border-rose-200 p-4 sm:p-5 space-y-3">
                      <p className="text-[15px] sm:text-base text-[#4d1c2c] font-medium leading-[1.6]">
                        {section.cta.note}
                      </p>
                      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
                        <a
                          href={section.cta.href}
                          className="inline-flex items-center justify-center gap-2 min-h-[42px] bg-[#be123c] hover:bg-[#9f1239] text-white font-semibold rounded-full px-5 py-2 text-sm shadow-sm transition-colors"
                        >
                          <span>{section.cta.label}</span>
                          <BsArrowRight size={14} />
                        </a>
                        {section.cta.secondaryHref && (
                          <a
                            href={section.cta.secondaryHref}
                            className="inline-flex items-center justify-center gap-2 min-h-[42px] bg-white hover:bg-rose-50 text-[#6e1f3a] font-semibold rounded-full border border-rose-300 px-5 py-2 text-sm transition-colors"
                          >
                            <span>{section.cta.secondaryLabel}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Topic Tags */}
            <div className="mt-8 pt-5 border-t border-rose-200/80">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#6e1f3a] mr-1">
                  <BsTag size={12} />
                  <span>Topics</span>
                </span>
                {post.keywords.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-rose-50 text-[#6e1f3a] border border-rose-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Related Guides */}
          <section aria-labelledby="related-heading" className="space-y-3">
            <h2
              id="related-heading"
              className="text-xl sm:text-2xl font-bold text-[#2d1019] px-1 drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)]"
              style={HEADING_FONT}
            >
              More PookieTap Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {related.map((item) => (
                <a
                  key={item.slug}
                  href={item.path}
                  className="rounded-2xl bg-white/95 backdrop-blur-md border border-rose-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all p-5 flex flex-col justify-between gap-2.5 min-w-0"
                >
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-[#6e1f3a]">
                      {item.category} • {item.readingTime}
                    </span>
                    <h3
                      className="text-lg font-bold text-[#2d1019] mt-1 leading-[1.3] break-words"
                      style={HEADING_FONT}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#9f1239]">
                    <span>Read Guide</span>
                    <BsArrowRight size={13} />
                  </span>
                </a>
              ))}
            </div>
          </section>
        </article>
      </main>

      <SiteFooter activePath="/blog" />
    </div>
  );
}

export default function BlogPage({ slug = null }) {
  if (slug) {
    const post = getBlogPostBySlug(slug);
    if (post) {
      return <BlogArticleView post={post} />;
    }
  }
  return <BlogIndexView />;
}
