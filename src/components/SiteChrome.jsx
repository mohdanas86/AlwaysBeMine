const FEATURE_LINKS = [
  { href: "/proposal", label: "Proposal" },
  { href: "/birthday", label: "Birthday" },
  { href: "/blog", label: "Blog" },
  { href: "/hash", label: "Link Maker" },
];

const TRUST_LINKS = [
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ activePath = "/" }) {
  return (
    <header className="sticky top-3 z-30 w-full max-w-4xl mx-auto mb-6">
      <div className="rounded-2xl sm:rounded-full bg-white/85 backdrop-blur-xl border border-rose-200/90 shadow-[0_10px_30px_-10px_rgba(190,18,60,0.22)] px-4 py-2.5 sm:px-5 flex flex-wrap items-center justify-between gap-2.5">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-rose-950 font-bold text-base sm:text-lg tracking-tight shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 focus-visible:ring-offset-2"
        >
          <img
            src="/pookietap-icon.png"
            alt="PookieTap logo"
            width={28}
            height={28}
            decoding="async"
            className="w-7 h-7 rounded-lg object-cover shadow-sm"
          />
          <span style={{ fontFamily: "Charm, Georgia, serif" }}>PookieTap</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center gap-1.5 sm:gap-2"
        >
          {FEATURE_LINKS.slice(0, 3).map(({ href, label }) => {
            const isActive = activePath === href;
            return (
              <a
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-rose-100 text-rose-950 font-semibold"
                    : "text-rose-900 hover:bg-rose-100/80"
                }`}
              >
                {label}
              </a>
            );
          })}
          <a
            href="/hash"
            aria-current={activePath === "/hash" ? "page" : undefined}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white shadow-sm transition-all"
          >
            <span>Create Link</span>
            <span aria-hidden="true">✨</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter({ activePath = "/" }) {
  return (
    <footer className="w-full max-w-4xl mx-auto mt-10">
      <div className="rounded-3xl bg-white/80 backdrop-blur-xl border border-rose-200 shadow-lg px-6 py-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-5 border-b border-rose-200/70">
          <div className="space-y-1.5 max-w-sm">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-rose-950 font-bold text-lg"
            >
              <img
                src="/pookietap-icon.png"
                alt=""
                width={24}
                height={24}
                decoding="async"
                className="w-6 h-6 rounded-md object-cover shadow-sm"
              />
              <span style={{ fontFamily: "Charm, Georgia, serif" }}>PookieTap</span>
            </a>
            <p className="text-xs sm:text-sm text-rose-900/85 leading-relaxed">
              Cute interactive cat proposals, birthday keepsakes, and personalized surprise links — free with no login needed.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 sm:gap-12">
            <nav aria-label="Surprise pages" className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-rose-800">
                Experiences
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm font-medium text-rose-900">
                <li>
                  <a
                    href="/"
                    aria-current={activePath === "/" ? "page" : undefined}
                    className="hover:text-rose-600 transition-colors"
                  >
                    Home
                  </a>
                </li>
                {FEATURE_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      aria-current={activePath === href ? "page" : undefined}
                      className="hover:text-rose-600 transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Trust and legal links" className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-rose-800">
                Info &amp; Trust
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm font-medium text-rose-900">
                {TRUST_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      aria-current={activePath === href ? "page" : undefined}
                      className={`transition-colors ${
                        activePath === href
                          ? "text-rose-700 font-semibold underline decoration-rose-300 underline-offset-2"
                          : "hover:text-rose-600"
                      }`}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-rose-800/85">
          <span>© {new Date().getFullYear()} PookieTap • pookietap.online</span>
          <a
            href="https://anasalamportfolio.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-rose-900 hover:text-rose-600 underline decoration-rose-300 underline-offset-2 transition-colors"
          >
            Developed by Anas
          </a>
        </div>
      </div>
    </footer>
  );
}
