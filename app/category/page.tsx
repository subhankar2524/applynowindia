import type { Metadata } from "next";
import Link from "next/link";
import {
  POST_TYPE_CATEGORIES,
  SECTOR_CATEGORIES,
  getCategoryPath,
  getJobsForCategory,
} from "@/lib/categories";
import { SITE_NAME, SITE_URL, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Browse Sarkari Job Categories",
  description:
    "Explore government job updates by type and sector: Latest Jobs, Admit Cards, Results, Answer Keys, Syllabus, Railways, Banking, SSC, UPSC, Defence, and State PSC.",
  alternates: {
    canonical: `${SITE_URL}/category`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/category`,
    title: `Browse Sarkari Job Categories — ${SITE_NAME}`,
    description:
      "Explore government job updates by type and sector across India.",
    siteName: SITE_NAME,
    locale: "en_IN",
  },
};

export default function CategoriesIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Categories", url: `${SITE_URL}/category` },
  ]);

  return (
    <div className="min-h-dvh bg-[#fafafa] font-sans text-[#171717]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="sticky top-0 z-20 border-b border-[#171717]/[0.08] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            ApplyNow <span className="text-red-500">India</span>
          </Link>
          <nav className="flex items-center gap-5 text-sm font-medium text-neutral-600">
            <Link href="/explore" className="hover:text-neutral-900">
              Explore Jobs
            </Link>
            <Link href="/category" className="text-neutral-900">
              Categories
            </Link>
            <Link href="/blog" className="hover:text-neutral-900">
              Blog
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-neutral-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-neutral-900">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-neutral-800">Categories</li>
          </ol>
        </nav>

        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Browse by Category
          </h1>
          <p className="mt-3 text-base leading-7 text-neutral-600">
            Jump straight to verified government job notifications, admit cards,
            results, answer keys, syllabus guides, or department-wise listings.
          </p>
        </div>

        <section className="mt-10">
          <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
            By Update Type
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {POST_TYPE_CATEGORIES.map((category) => {
              const count = getJobsForCategory(category).length;
              return (
                <Link
                  key={category.slug}
                  href={getCategoryPath(category.slug)}
                  className="group flex flex-col justify-between rounded-2xl border border-[#171717]/[0.08] bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-medium text-white">
                        {category.shortLabel}
                      </span>
                      <span className="text-xs font-medium text-neutral-500">
                        {count} {count === 1 ? "post" : "posts"}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-neutral-900 group-hover:underline">
                      {category.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-neutral-600">
                      {category.description}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-medium text-neutral-900">
                    View listings →
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
            By Sector &amp; Department
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SECTOR_CATEGORIES.map((category) => {
              const count = getJobsForCategory(category).length;
              return (
                <Link
                  key={category.slug}
                  href={getCategoryPath(category.slug)}
                  className="group flex flex-col justify-between rounded-2xl border border-[#171717]/[0.08] bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700">
                        {category.shortLabel}
                      </span>
                      <span className="text-xs font-medium text-neutral-500">
                        {count} {count === 1 ? "post" : "posts"}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-neutral-900 group-hover:underline">
                      {category.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-neutral-600">
                      {category.description}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-medium text-neutral-900">
                    View listings →
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
