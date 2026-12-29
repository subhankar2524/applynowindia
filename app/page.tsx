import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ApplyNow India — Sarkari Job Portal",
  description:
    "Discover verified Sarkari (government) job openings across India. Stay updated with UPSC, SSC, Railways, Banking, Defence, and State PSC vacancies.",
};

const BACKGROUND_IMAGE =
  "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

export default function Home() {
  return (
    <div
      className="relative flex h-dvh flex-col items-center justify-center overflow-hidden bg-slate-900 bg-cover bg-top bg-no-repeat font-sans"
      style={{ backgroundImage: `url(${BACKGROUND_IMAGE})` }}
    >
      {/* Gradient tint overlay over background photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "linear-gradient(120deg, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.68) 48%, rgba(0, 0, 0, 0.25) 100%)",
        }}
      />

      <main className="relative z-10 flex h-full w-full max-w-4xl flex-col items-center justify-between px-6 py-8 sm:items-start sm:px-16 sm:py-12">
        {/* Top brand mark */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-900 shadow-sm">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 17 12 4l7 13" />
              <path d="M8.5 13h7" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-semibold tracking-tight text-white">
              ApplyNow <span className="text-red-400">India</span>
            </span>
            <span className="mt-1 text-xs text-slate-300">
              Sarkari Jobs
            </span>
          </div>
        </div>

        {/* Center editorial hero */}
        <div className="flex flex-col items-center gap-4 py-4 text-center sm:items-start sm:gap-5 sm:py-6 sm:text-left">
          <h1 className="max-w-lg text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl sm:leading-[1.15]">
            Your single destination for{" "}
            <span className="text-orange-500">Sarkari</span>{" "}
            <span className="text-green-500">careers</span>.
          </h1>

          <p className="max-w-md text-base leading-7 text-slate-200/90 sm:text-lg sm:leading-8">
            Track official government vacancies—UPSC, SSC, Railways, Banking,
            Defence, and State PSC—across India.
          </p>

          <dl className="mt-2 grid w-full max-w-md grid-cols-2 gap-6 border-t border-white/15 pt-6 text-left">
            <div id="sarkari">
              <dt className="text-xs font-medium text-slate-300">
                Central &amp; State
              </dt>
              <dd className="mt-1 text-sm font-semibold text-white">
                UPSC, SSC, Railways &amp; PSC
              </dd>
            </div>
            <div id="updates">
              <dt className="text-xs font-medium text-slate-300">
                Exam Updates
              </dt>
              <dd className="mt-1 text-sm font-semibold text-white">
                Notifications, Admit Cards &amp; Results
              </dd>
            </div>
          </dl>
        </div>

        {/* Bottom dual CTA actions */}
        <div className="flex w-full flex-col gap-5">
          <div className="flex w-full flex-col gap-3 text-base font-medium sm:w-auto sm:flex-row sm:gap-4">
            <Link
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-7 text-slate-900 shadow-sm transition-colors hover:bg-slate-100 sm:w-auto"
              href="/explore"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 21h18" />
                <path d="M5 21V7l7-4 7 4v14" />
                <path d="M9 21v-4h6v4" />
              </svg>
              Explore Sarkari Jobs
            </Link>
            <Link
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/20 sm:w-auto"
              href="/explore"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
              </svg>
              Latest Notifications
            </Link>
          </div>

          <p className="text-center text-xs text-slate-300/80 sm:text-left">
            Updated daily · Free for job seekers · Pan-India coverage ·{" "}
            <Link
              href="/blog"
              className="underline decoration-white/40 underline-offset-4 hover:text-white"
            >
              Read our Blog
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
