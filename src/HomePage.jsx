import { useEffect } from "react";
import { BsArrowRight, BsHeartFill, BsLink45Deg, BsStars, BsGift } from "react-icons/bs";
import heroCatGif from "./assets/GifData/main_temp.gif";

const OCCASIONS = [
  {
    id: "proposal",
    title: "Cute Cat Proposal Page",
    badge: "Free • Live",
    live: true,
    href: "/proposal",
    cta: "Open Proposal",
    description:
      "A free cute cat yes-or-no proposal link with romantic music, playful reactions, and one-tap WhatsApp replies.",
    Icon: BsHeartFill,
  },
  {
    id: "hash",
    title: "Free Personalized Link Maker",
    badge: "Free • Live",
    live: true,
    href: "/hash",
    cta: "Create Link",
    description:
      "Make a custom pookie link with no login—ready to drop in WhatsApp, Instagram DM, or SMS for your crush or bestie.",
    Icon: BsLink45Deg,
  },
  {
    id: "birthday",
    title: "Interactive Birthday Surprise Page",
    badge: "New • Live",
    live: true,
    href: "/birthday",
    cta: "Open Birthday Page",
    description:
      "A 6-chapter birthday keepsake with a live love timer, 6 flip cards, Polaroid photos, wax-seal letter, candle cake, sky lanterns & modern songs.",
    Icon: BsGift,
  },
  {
    id: "bestie",
    title: "Cute Surprise Link for Besties",
    badge: "Coming Soon",
    live: false,
    description:
      "Playful cute cat cards and funny yes-or-no surprises made to brighten your best friend's whole week.",
    Icon: BsStars,
  },
];

export default function HomePage() {
  useEffect(() => {
    document.title =
      "PookieTap: Free Cute Cat Proposal and Surprise Links";
  }, []);

  return (
    <div className="relative z-10 min-h-screen w-full max-w-full overflow-x-hidden flex flex-col px-4 pt-4 pb-8 sm:pt-6 sm:pb-10 text-zinc-900">
      {/* Site Header */}
      <header className="sticky top-3 z-30 w-full max-w-4xl mx-auto mb-6">
        <div className="rounded-2xl sm:rounded-full bg-white/85 backdrop-blur-xl border border-rose-200/90 shadow-[0_10px_30px_-10px_rgba(190,18,60,0.22)] px-4 py-2.5 sm:px-5 flex flex-wrap items-center justify-between gap-2.5">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-rose-950 font-bold text-base sm:text-lg tracking-tight shrink-0"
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
            <a
              href="/proposal"
              className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium text-rose-900 hover:bg-rose-100/80 transition-colors"
            >
              Proposal
            </a>
            <a
              href="/birthday"
              className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium text-rose-900 hover:bg-rose-100/80 transition-colors"
            >
              Birthday
            </a>
            <a
              href="/hash"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white shadow-sm transition-all"
            >
              <span>Create Link</span>
              <span aria-hidden="true">✨</span>
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full">
        <div className="w-full max-w-4xl mx-auto space-y-8">
        {/* Hero Card */}
        <section className="p-[1.5px] rounded-3xl bg-gradient-to-br from-rose-300 via-pink-100 to-rose-400 shadow-[0_22px_55px_-16px_rgba(190,18,60,0.42)]">
          <div className="rounded-[22px] bg-white/85 backdrop-blur-xl px-6 py-8 sm:px-10 sm:py-10 text-center flex flex-col items-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200 mb-5">
              <img
                src="/pookietap-icon.png"
                alt=""
                width={20}
                height={20}
                decoding="async"
                className="w-5 h-5 rounded-md object-cover shadow-sm"
              />
              <span>PookieTap • pookietap.online</span>
            </span>

            <img
              src={heroCatGif}
              alt="Cute animated cats on PookieTap"
              width={180}
              height={180}
              fetchPriority="high"
              decoding="async"
              className="w-36 h-36 sm:w-44 sm:h-44 object-cover object-center rounded-2xl mb-5"
            />

            <h1
              className="min-h-[76px] sm:min-h-[112px] flex items-center justify-center text-3xl sm:text-5xl font-bold text-rose-950 leading-tight mb-3 max-w-2xl"
              style={{ fontFamily: "Charm, Georgia, serif" }}
            >
              Free Cute Cat Proposal &amp; Surprise Links ✨
            </h1>

            <p className="text-sm sm:text-base text-rose-900/85 max-w-xl mb-6 leading-relaxed">
              Send a free personalized surprise link (no login needed) to your partner, crush,
              friends, or besties, complete with cute cat reactions, music, and one-tap WhatsApp replies.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="/proposal"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white font-semibold rounded-full px-6 py-3 text-sm sm:text-base shadow-[0_10px_25px_-5px_rgba(190,18,60,0.5)] hover:scale-[1.03] active:scale-95 transition-all"
              >
                <span>Open Proposal Page 💕</span>
                <BsArrowRight size={16} />
              </a>

              <a
                href="/birthday"
                className="inline-flex items-center gap-2 bg-white hover:bg-rose-50 text-rose-900 font-semibold rounded-full border border-rose-300 px-6 py-3 text-sm sm:text-base shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 transition-all"
              >
                <BsGift size={17} />
                <span>Birthday Surprise 🎂</span>
              </a>

              <a
                href="/hash"
                className="inline-flex items-center gap-2 bg-white hover:bg-rose-50 text-rose-900 font-semibold rounded-full border border-rose-300 px-6 py-3 text-sm sm:text-base shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 transition-all"
              >
                <BsLink45Deg size={18} />
                <span>Create Custom Link ✨</span>
              </a>
            </div>
          </div>
        </section>

        {/* Occasions Directory */}
        <section aria-labelledby="occasions-heading" className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2 px-1">
            <div>
              <h2
                id="occasions-heading"
                className="text-2xl sm:text-3xl font-bold text-rose-950 drop-shadow-[0_1px_10px_rgba(255,255,255,0.85)]"
                style={{ fontFamily: "Charm, serif" }}
              >
                Free Surprise Links for Partner, Crush &amp; Besties 🎀
              </h2>
              <p className="text-xs sm:text-sm text-rose-950/85">
                Start with a free cute cat yes-or-no proposal link today — birthdays &amp; bestie cards are coming soon.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {OCCASIONS.map(({ id, title, badge, live, href, cta, description, Icon }) => (
              <div
                key={id}
                className={`rounded-2xl border p-5 backdrop-blur-xl transition-all ${
                  live
                    ? "bg-white/85 border-rose-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                    : "bg-white/65 border-rose-200/70 shadow-sm"
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-rose-100 text-rose-700 border border-rose-200">
                    <Icon size={18} />
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider border ${
                      live
                        ? "bg-rose-600 text-white border-rose-600"
                        : "bg-rose-50 text-rose-700 border-rose-200"
                    }`}
                  >
                    {badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-rose-950 mb-1.5">{title}</h3>
                <p className="text-xs sm:text-sm text-rose-900/80 leading-relaxed mb-4">
                  {description}
                </p>

                {live ? (
                  <a
                    href={href}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-rose-700 hover:text-rose-900 transition-colors"
                  >
                    <span>{cta}</span>
                    <BsArrowRight size={14} />
                  </a>
                ) : (
                  <span className="text-xs font-medium text-rose-500">
                    Launching soon on PookieTap ✨
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Simple How It Works (no internal secrets exposed) */}
        <section
          aria-labelledby="how-it-works-heading"
          className="rounded-3xl bg-white/80 backdrop-blur-xl border border-rose-200 shadow-lg p-6 sm:p-8"
        >
          <h2
            id="how-it-works-heading"
            className="text-xl sm:text-2xl font-bold text-rose-950 mb-4"
            style={{ fontFamily: "Charm, serif" }}
          >
            How Free PookieTap Links Work (No Login Needed) ✨
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="rounded-2xl bg-rose-50/80 border border-rose-200/70 p-4">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                Step 1
              </span>
              <h3 className="text-sm font-bold text-rose-950 mt-1 mb-1">Enter Their Name</h3>
              <p className="text-xs text-rose-900/80 leading-relaxed">
                Open the <a href="/hash" className="underline font-semibold text-rose-700">link builder</a> and type your partner&apos;s, crush&apos;s, or bestie&apos;s name.
              </p>
            </div>
            <div className="rounded-2xl bg-rose-50/80 border border-rose-200/70 p-4">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                Step 2
              </span>
              <h3 className="text-sm font-bold text-rose-950 mt-1 mb-1">Send Anywhere</h3>
              <p className="text-xs text-rose-900/80 leading-relaxed">
                Copy the link and drop it in WhatsApp, Instagram DM, Snapchat, or SMS. No login needed.
              </p>
            </div>
            <div className="rounded-2xl bg-rose-50/80 border border-rose-200/70 p-4">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                Step 3
              </span>
              <h3 className="text-sm font-bold text-rose-950 mt-1 mb-1">Get Their Reply 💕</h3>
              <p className="text-xs text-rose-900/80 leading-relaxed">
                They enjoy the cute cat reactions, music, and celebration, then message you back in one tap.
              </p>
            </div>
          </div>
        </section>
        </div>
      </main>

      {/* Site Footer */}
      <footer className="w-full max-w-4xl mx-auto mt-10">
        <div className="rounded-3xl bg-white/80 backdrop-blur-xl border border-rose-200 shadow-lg px-6 py-6 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-5 border-b border-rose-200/70">
            <div className="space-y-1.5 max-w-md">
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
              <p className="text-xs sm:text-sm text-rose-900/80 leading-relaxed">
                Cute interactive cat proposals, birthday keepsakes, and personalized surprise links — free with no login needed.
              </p>
            </div>

            <nav
              aria-label="Footer links"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-rose-900"
            >
              <a href="/" className="hover:text-rose-600 transition-colors">
                Home
              </a>
              <a href="/proposal" className="hover:text-rose-600 transition-colors">
                Proposal
              </a>
              <a href="/birthday" className="hover:text-rose-600 transition-colors">
                Birthday
              </a>
              <a href="/hash" className="hover:text-rose-600 transition-colors">
                Link Maker
              </a>
            </nav>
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
    </div>
  );
}
