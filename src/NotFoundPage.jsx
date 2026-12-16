import { useEffect } from "react";
import { BsArrowLeft, BsLink45Deg } from "react-icons/bs";

export default function NotFoundPage() {
  useEffect(() => {
    document.title = "Page Not Found | PookieTap";
  }, []);

  return (
    <main className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-4 py-14 text-zinc-900">
      <div className="w-full max-w-md p-[1.5px] rounded-3xl bg-gradient-to-br from-rose-300 via-pink-100 to-rose-400 shadow-[0_20px_50px_-15px_rgba(190,18,60,0.4)]">
        <div className="rounded-[22px] bg-white/85 backdrop-blur-xl p-6 sm:p-8 text-center">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200 mb-4">
            404 • Not Found
          </span>
          <h1
            className="text-3xl sm:text-4xl font-bold text-rose-950 mb-2"
            style={{ fontFamily: "Charm, serif" }}
          >
            Oops! Wrong Turn 🐾
          </h1>
          <p className="text-sm text-rose-900/85 mb-6">
            This surprise link doesn&apos;t exist or may have been mistyped.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white font-semibold rounded-full px-5 py-2.5 text-sm shadow-md hover:scale-[1.02] active:scale-95 transition-all"
            >
              <BsArrowLeft size={15} />
              <span>Go to PookieTap</span>
            </a>
            <a
              href="/hash"
              className="inline-flex items-center gap-1.5 bg-white hover:bg-rose-50 text-rose-900 font-semibold rounded-full border border-rose-300 px-5 py-2.5 text-sm shadow-sm transition-colors"
            >
              <BsLink45Deg size={17} />
              <span>Create Link</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
