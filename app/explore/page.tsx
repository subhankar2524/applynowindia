import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CATEGORY_PAGES, getCategoryPath } from "@/lib/categories";
import { SITE_NAME, SITE_URL, getJobPath } from "@/lib/seo";
import { JOB_POSTINGS } from "./data";
import ExploreClient from "./explore-client";

export const metadata: Metadata = {
  title: "Explore Sarkari Jobs",
  description:
    "Browse and filter verified Sarkari (government) job notices across India by category, qualification, state, and closing date.",
  alternates: {
    canonical: `${SITE_URL}/explore`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/explore`,
    title: `Explore Sarkari Jobs — ${SITE_NAME}`,
    description:
      "Browse and filter verified Sarkari (government) job notices across India by category, qualification, state, and closing date.",
    siteName: SITE_NAME,
    locale: "en_IN",
  },
};

function ExploreFallback() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#fafafa] font-sans text-[#171717]">
      <div className="h-14 border-b border-[#171717]/[0.08] bg-white" />
      <div className="mx-auto flex w-full max-w-[1440px] gap-6 px-6 py-8">
        <div className="hidden h-96 w-[264px] shrink-0 rounded-xl border border-[#171717]/[0.08] bg-white lg:block" />
        <div className="h-96 flex-1 rounded-xl border border-[#171717]/[0.08] bg-white" />
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <>
      <Suspense fallback={<ExploreFallback />}>
        <ExploreClient />
      </Suspense>
      <nav aria-label="Job categories" className="sr-only">
        <Link href="/category">All Categories</Link>
        <ul>
          {CATEGORY_PAGES.map((category) => (
            <li key={category.slug}>
              <Link href={getCategoryPath(category.slug)}>
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="All job postings" className="sr-only">
        <ul>
          {JOB_POSTINGS.map((job) => (
            <li key={job.id}>
              <Link href={getJobPath(job)}>
                {job.title} — {job.organization} ({job.state})
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
