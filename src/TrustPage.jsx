import { useEffect } from "react";
import {
  BsShieldCheck,
  BsHeartFill,
  BsFileText,
  BsEnvelopeHeart,
  BsArrowRight,
  BsCheckCircleFill,
} from "react-icons/bs";
import { SiteHeader, SiteFooter } from "./components/SiteChrome.jsx";
import { ROUTE_SEO_META } from "./utils/seoRoutes.js";

const TRUST_PAGES = {
  about: {
    path: "/about",
    badge: "About PookieTap",
    Icon: BsHeartFill,
    heading: "Cute, Safe & Free Surprise Links Made With Care",
    intro:
      "PookieTap (pookietap.online) is a lightweight, zero-login web app built to make sending thoughtful proposals and birthday keepsakes simple, playful, and genuinely memorable.",
    sections: [
      {
        title: "What You Can Send",
        body: "Create personalized cat proposal pages (/proposal), multi-chapter birthday keepsake experiences (/birthday), or custom-name links (/hash) ready to share over WhatsApp, Instagram DM, or SMS.",
      },
      {
        title: "Free With No Login",
        body: "You never have to create an account, enter a password, or pay to build or open a surprise link. Every experience runs smoothly right in your browser on phone and desktop.",
      },
      {
        title: "Built by Anas Alam",
        body: "Designed, built, and maintained independently by Anas Alam. Our goal is keeping the site fast, ad-free, respectful of your privacy, and fun to share with people who matter to you.",
      },
    ],
    highlights: [
      "100% free — no accounts, subscriptions, or paywalls",
      "Works on mobile and desktop browsers over HTTPS",
      "Personalized share links keep names inside the URL itself",
    ],
  },
  privacy: {
    path: "/privacy",
    badge: "Privacy Policy",
    Icon: BsShieldCheck,
    heading: "Your Surprises Stay Between You & Them",
    intro:
      "PookieTap is designed around privacy by default. We collect as little data as possible and never sell, trade, or share personal information.",
    sections: [
      {
        title: "1. No Accounts or User Tracking Profiles",
        body: "We do not require registration, logins, phone numbers, or passwords to create or view any PookieTap surprise link.",
      },
      {
        title: "2. Personalized Names & Keepsake Text",
        body: "Custom recipient names, messages, and theme choices created on /hash or /birthday are encoded directly inside the share link URL you copy—we do not store your private proposal notes or recipients in a database.",
      },
      {
        title: "3. Optional Birthday Photo Uploads",
        body: "If you choose to upload optional photos for a /birthday keepsake card, those images are stored via Cloudinary solely so your recipient can view the photos inside the card link you share.",
      },
      {
        title: "4. External Links & Hosting",
        body: "Opening external links such as WhatsApp sharing (wa.me) or external creator portfolio links takes you outside pookietap.online and is governed by those third-party services. Standard server HTTPS access logs are handled by Netlify.",
      },
    ],
    highlights: [
      "Zero ad networks or third-party ad trackers",
      "No passwords, payment details, or personal accounts stored",
      "Questions or removal requests? Reach us via /contact",
    ],
  },
  terms: {
    path: "/terms",
    badge: "Terms of Use",
    Icon: BsFileText,
    heading: "Simple Guidelines for Sharing Kind Surprises",
    intro:
      "By opening or creating links on PookieTap (pookietap.online), you agree to use the site kindly, responsibly, and only for lawful personal greetings.",
    sections: [
      {
        title: "1. Personal, Non-Commercial Use",
        body: "PookieTap is provided free for personal romantic proposals, birthday keepsakes, and friendly surprises. Automated scraping, spam link generation, or impersonation is not permitted.",
      },
      {
        title: "2. Content You Include",
        body: "You are responsible for the names, custom messages, and photos you place into shareable links. Please only upload photos you have permission to share and keep messages respectful.",
      },
      {
        title: "3. Availability & Updates",
        body: "We work hard to keep PookieTap reliable and fast, though features, music playlists, and visual templates may be updated over time. PookieTap is provided as-is without warranties.",
      },
    ],
    highlights: [
      "Be kind—never use surprise links to harass or mislead",
      "No deceptive impersonation or automated bulk traffic",
      "Contact us anytime if a shared photo or bug needs attention",
    ],
  },
  contact: {
    path: "/contact",
    badge: "Contact & Creator",
    Icon: BsEnvelopeHeart,
    heading: "Get in Touch With PookieTap",
    intro:
      "Have a question, feedback, photo-removal request, or bug report? You can reach the creator directly using the verified channels below.",
    sections: [
      {
        title: "Direct Email Support",
        body: "Send feedback, bug reports, or privacy/takedown requests directly to coadanas@gmail.com and include the link or screenshot if reporting an issue.",
        linkHref: "mailto:coadanas@gmail.com",
        linkLabel: "Email coadanas@gmail.com",
      },
      {
        title: "Creator Portfolio",
        body: "PookieTap is developed and maintained by Anas Alam. View other web projects and background details on the official portfolio site.",
        linkHref: "https://anasalamportfolio.netlify.app/",
        linkLabel: "Visit Creator Portfolio",
        external: true,
      },
      {
        title: "Official Domain Notice",
        body: "The only official home of PookieTap is https://pookietap.online. PookieTap never asks for passwords, bank cards, or one-time codes.",
        linkHref: "/",
        linkLabel: "Back to PookieTap Home",
      },
    ],
    highlights: [
      "Official site: https://pookietap.online",
      "Maintained by Anas Alam (coadanas@gmail.com)",
      "Fast response for bug fixes, SEO feedback, or privacy requests",
    ],
  },
};

export default function TrustPage({ page = "about" }) {
  const config = TRUST_PAGES[page] || TRUST_PAGES.about;
  const seoMeta = ROUTE_SEO_META[config.path];
  const { Icon } = config;

  useEffect(() => {
    if (seoMeta?.title) {
      document.title = seoMeta.title;
    }
  }, [seoMeta]);

  return (
    <div className="relative z-10 min-h-screen w-full max-w-full overflow-x-hidden flex flex-col px-4 pt-4 pb-8 sm:pt-6 sm:pb-10 text-zinc-900">
      <SiteHeader activePath={config.path} />

      <main className="flex-1 w-full">
        <div className="w-full max-w-4xl mx-auto space-y-6">
          {/* Hero Card */}
          <section className="p-[1.5px] rounded-3xl bg-gradient-to-br from-rose-300 via-pink-100 to-rose-400 shadow-[0_22px_55px_-16px_rgba(190,18,60,0.42)]">
            <div className="rounded-[22px] bg-white/85 backdrop-blur-xl px-6 py-7 sm:px-10 sm:py-9 text-center flex flex-col items-center">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200 mb-4">
                <Icon size={13} />
                <span>{config.badge}</span>
              </span>

              <h1
                className="text-3xl sm:text-5xl font-bold text-rose-950 leading-tight mb-3 max-w-2xl"
                style={{ fontFamily: "Charm, Georgia, serif" }}
              >
                {config.heading}
              </h1>

              <p className="text-sm sm:text-base text-rose-900/90 max-w-2xl leading-relaxed">
                {config.intro}
              </p>
            </div>
          </section>

          {/* Details Cards */}
          <section className="grid grid-cols-1 gap-4">
            {config.sections.map((section) => (
              <div
                key={section.title}
                className="rounded-2xl bg-white/85 backdrop-blur-xl border border-rose-200 shadow-md p-5 sm:p-6 space-y-2"
              >
                <h2
                  className="text-xl sm:text-2xl font-bold text-rose-950"
                  style={{ fontFamily: "Charm, Georgia, serif" }}
                >
                  {section.title}
                </h2>
                <p className="text-sm sm:text-base text-rose-900/85 leading-relaxed">
                  {section.body}
                </p>
                {section.linkHref && (
                  <div className="pt-1">
                    <a
                      href={section.linkHref}
                      target={section.external ? "_blank" : undefined}
                      rel={section.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-700 hover:text-rose-900 underline decoration-rose-300 underline-offset-2 transition-colors"
                    >
                      <span>{section.linkLabel}</span>
                      <BsArrowRight size={14} />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </section>

          {/* Summary Trust Highlights */}
          <section className="rounded-3xl bg-white/80 backdrop-blur-xl border border-rose-200 shadow-lg p-6 sm:p-7">
            <h2
              className="text-lg sm:text-xl font-bold text-rose-950 mb-3"
              style={{ fontFamily: "Charm, Georgia, serif" }}
            >
              At a Glance ✨
            </h2>
            <ul className="space-y-2 mb-5">
              {config.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-rose-900/90"
                >
                  <BsCheckCircleFill className="shrink-0 mt-0.5 text-rose-600" size={15} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/proposal"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white font-semibold rounded-full px-5 py-2.5 text-sm shadow-sm transition-all"
              >
                <span>Open Proposal Page 💕</span>
                <BsArrowRight size={14} />
              </a>
              <a
                href="/hash"
                className="inline-flex items-center gap-2 bg-white hover:bg-rose-50 text-rose-900 font-semibold rounded-full border border-rose-300 px-5 py-2.5 text-sm shadow-sm transition-all"
              >
                <span>Create Custom Link ✨</span>
              </a>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter activePath={config.path} />
    </div>
  );
}
