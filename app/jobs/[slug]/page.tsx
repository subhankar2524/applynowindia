import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JOB_POSTINGS, POST_TYPE_META } from "@/app/explore/data";
import {
  getCategoryPath,
  getCategorySlugForName,
  getCategorySlugForPostType,
  getCategoryUrl,
} from "@/lib/categories";
import {
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildJobPostingJsonLd,
  findJobBySlug,
  getJobSlug,
  getJobUrl,
} from "@/lib/seo";

interface JobPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return JOB_POSTINGS.map((job) => ({
    slug: getJobSlug(job),
  }));
}

export async function generateMetadata({
  params,
}: JobPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = findJobBySlug(slug);

  if (!job) {
    return {
      title: "Job Not Found",
      robots: { index: false, follow: false },
    };
  }

  const typeMeta = POST_TYPE_META[job.postType];
  const url = getJobUrl(job);
  const title = `${job.title} — ${typeMeta.label} (${job.organization})`;
  const description = `${job.summary} Vacancies: ${job.vacancies.toLocaleString("en-IN")}. Qualification: ${job.qualification}. Last date: ${job.deadline}.`;

  return {
    title,
    description,
    keywords: [
      job.title,
      job.organization,
      job.category,
      job.state,
      job.qualification,
      typeMeta.label,
      "Sarkari Job",
      SITE_NAME,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: "en_IN",
      images: job.imageUrl
        ? [
            {
              url: job.imageUrl,
              alt: job.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: job.imageUrl ? [job.imageUrl] : undefined,
    },
  };
}

export default async function JobDetailPage({ params }: JobPageProps) {
  const { slug } = await params;
  const job = findJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const typeMeta = POST_TYPE_META[job.postType];
  const url = getJobUrl(job);
  const categorySlug = getCategorySlugForName(job.category);
  const postTypeSlug = getCategorySlugForPostType(job.postType);
  const jobPostingJsonLd = buildJobPostingJsonLd(job);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Explore Jobs", url: `${SITE_URL}/explore` },
    { name: job.category, url: getCategoryUrl(categorySlug) },
    { name: job.title, url },
  ]);

  return (
    <div className="min-h-dvh bg-[#fafafa] font-sans text-[#171717]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="border-b border-[#171717]/[0.08] bg-white">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            ApplyNow <span className="text-red-500">India</span>
          </Link>
          <Link
            href="/explore"
            className="text-sm font-medium text-neutral-600 hover:text-neutral-900"
          >
            ← All Sarkari Jobs
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-8">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-neutral-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-neutral-900">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/explore" className="hover:text-neutral-900">
                Explore
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={getCategoryPath(categorySlug)}
                className="hover:text-neutral-900"
              >
                {job.category}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-neutral-800">{job.title}</li>
          </ol>
        </nav>

        <article className="overflow-hidden rounded-2xl border border-[#171717]/[0.08] bg-white shadow-sm">
          {job.imageUrl && (
            <div className="aspect-[16/7] w-full overflow-hidden bg-neutral-100">
              <img
                src={job.imageUrl}
                alt={job.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={getCategoryPath(postTypeSlug)}
              className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white hover:bg-slate-800"
            >
              {typeMeta.label}
            </Link>
            <Link
              href={getCategoryPath(categorySlug)}
              className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-200"
            >
              {job.category}
            </Link>
            <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
              {job.state}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
            {job.title}
          </h1>
          <p className="mt-1 text-sm font-medium text-neutral-600">
            {job.organization} · Advt No: {job.advtNo}
          </p>

          <p className="mt-5 text-base leading-7 text-neutral-700">
            {job.summary}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-[#171717]/[0.06] bg-neutral-50 p-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-neutral-500">Vacancies</dt>
              <dd className="mt-0.5 text-sm font-semibold">
                {job.vacancies.toLocaleString("en-IN")}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-neutral-500">Qualification</dt>
              <dd className="mt-0.5 text-sm font-semibold">
                {job.qualification}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-neutral-500">Pay Scale</dt>
              <dd className="mt-0.5 text-sm font-semibold">{job.payLabel}</dd>
            </div>
            <div>
              <dt className="text-xs text-neutral-500">Age Limit</dt>
              <dd className="mt-0.5 text-sm font-semibold">{job.ageLimit}</dd>
            </div>
            <div>
              <dt className="text-xs text-neutral-500">Last Date</dt>
              <dd className="mt-0.5 text-sm font-semibold">{job.deadline}</dd>
            </div>
            <div>
              <dt className="text-xs text-neutral-500">Exam Date</dt>
              <dd className="mt-0.5 text-sm font-semibold">{job.examDate}</dd>
            </div>
          </dl>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <section>
              <h2 className="text-sm font-semibold text-neutral-900">
                Eligibility &amp; Details
              </h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-neutral-700">
                {job.eligibilityDetails.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-sm font-semibold text-neutral-900">
                Selection Process
              </h2>
              <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-neutral-700">
                {job.selectionSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>
          </div>

          <section className="mt-6 border-t border-[#171717]/[0.06] pt-6">
            <h2 className="text-sm font-semibold text-neutral-900">
              Important Links
            </h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {job.importantLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg border border-[#171717]/[0.12] bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-50"
                >
                  {link.label} ↗
                </a>
              ))}
              <a
                href={job.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
              >
                {typeMeta.ctaLabel} ↗
              </a>
            </div>
          </section>
          </div>
        </article>
      </main>
    </div>
  );
}
