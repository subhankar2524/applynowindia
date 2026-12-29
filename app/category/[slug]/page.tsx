import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POST_TYPE_META } from "@/app/explore/data";
import {
  CATEGORY_PAGES,
  POST_TYPE_CATEGORIES,
  SECTOR_CATEGORIES,
  buildCollectionPageJsonLd,
  findCategoryBySlug,
  getCategoryPath,
  getCategoryUrl,
  getJobsForCategory,
} from "@/lib/categories";
import {
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbJsonLd,
  getJobPath,
} from "@/lib/seo";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATEGORY_PAGES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = findCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category Not Found",
      robots: { index: false, follow: false },
    };
  }

  const jobs = getJobsForCategory(category);
  const url = getCategoryUrl(category.slug);
  const title = `${category.name} (${jobs.length})`;
  const description = category.description;

  return {
    title,
    description,
    keywords: [...category.keywords, "Sarkari Job", SITE_NAME],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      url,
      title: `${title} — ${SITE_NAME}`,
      description,
      siteName: SITE_NAME,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${SITE_NAME}`,
      description,
    },
  };
}

export default async function CategoryDetailPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;
  const category = findCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const jobs = getJobsForCategory(category);
  const url = getCategoryUrl(category.slug);
  const totalVacancies = jobs.reduce((sum, job) => sum + job.vacancies, 0);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Categories", url: `${SITE_URL}/category` },
    { name: category.name, url },
  ]);
  const collectionJsonLd = buildCollectionPageJsonLd(category, jobs);

  return (
    <div className="min-h-dvh bg-[#fafafa] font-sans text-[#171717]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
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

      <main className="mx-auto max-w-5xl px-6 py-8">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-neutral-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-neutral-900">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/category" className="hover:text-neutral-900">
                Categories
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-neutral-800">{category.name}</li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white">
            {category.kind === "type" ? "Update Type" : "Sector Category"}
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            {category.name}
          </h1>
          <p className="mt-2.5 text-base leading-7 text-neutral-600">
            {category.description}
          </p>
          <p className="mt-2 text-sm text-neutral-500">
            Showing <strong className="text-neutral-900">{jobs.length}</strong>{" "}
            {jobs.length === 1 ? "notification" : "notifications"} ·{" "}
            <strong className="text-neutral-900">
              {totalVacancies.toLocaleString("en-IN")}
            </strong>{" "}
            total vacancies
          </p>
        </div>

        {/* Crawlable category switcher */}
        <nav
          aria-label="Category filters"
          className="mt-6 flex flex-wrap gap-2 border-b border-[#171717]/[0.08] pb-6"
        >
          {POST_TYPE_CATEGORIES.map((item) => {
            const active = item.slug === category.slug;
            return (
              <Link
                key={item.slug}
                href={getCategoryPath(item.slug)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-slate-900 text-white"
                    : "border border-[#171717]/[0.08] bg-white text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                {item.shortLabel}
              </Link>
            );
          })}
          {SECTOR_CATEGORIES.map((item) => {
            const active = item.slug === category.slug;
            return (
              <Link
                key={item.slug}
                href={getCategoryPath(item.slug)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-slate-900 text-white"
                    : "border border-[#171717]/[0.08] bg-white text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                {item.shortLabel}
              </Link>
            );
          })}
        </nav>

        {jobs.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#171717]/[0.08] bg-white p-10 text-center">
            <h2 className="text-lg font-semibold text-neutral-900">
              No active notifications right now
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Check back soon or browse all available Sarkari job postings.
            </p>
            <Link
              href="/explore"
              className="mt-5 inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Explore all jobs
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {jobs.map((job) => {
              const typeMeta = POST_TYPE_META[job.postType];
              return (
                <article
                  key={job.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#171717]/[0.08] bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-medium text-white">
                        {typeMeta.label}
                      </span>
                      <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700">
                        {job.category}
                      </span>
                      <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700">
                        {job.state}
                      </span>
                    </div>

                    <h2 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-neutral-900">
                      <Link
                        href={getJobPath(job)}
                        className="hover:underline"
                      >
                        {job.title}
                      </Link>
                    </h2>
                    <p className="mt-1 text-xs font-medium text-neutral-500">
                      {job.organization}
                    </p>
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-neutral-600">
                      {job.summary}
                    </p>

                    <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-[#171717]/[0.06] pt-4 text-xs">
                      <div>
                        <dt className="text-neutral-500">Vacancies</dt>
                        <dd className="mt-0.5 font-semibold text-neutral-900">
                          {job.vacancies.toLocaleString("en-IN")}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-neutral-500">Qualification</dt>
                        <dd className="mt-0.5 font-semibold text-neutral-900">
                          {job.qualification}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-neutral-500">Last Date</dt>
                        <dd className="mt-0.5 font-semibold text-neutral-900">
                          {job.deadline}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#171717]/[0.06] bg-neutral-50/70 px-5 py-3 sm:px-6">
                    <span className="text-xs font-medium text-neutral-600">
                      {job.payLabel}
                    </span>
                    <Link
                      href={getJobPath(job)}
                      className="text-xs font-semibold text-neutral-900 hover:underline"
                    >
                      View details →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
