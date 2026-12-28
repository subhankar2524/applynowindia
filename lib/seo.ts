import { JOB_POSTINGS, POST_TYPE_META, type JobPosting } from "@/app/explore/data";

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export const SITE_URL = normalizeUrl(
  process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    "https://www.applynowindia.online"
);

export const SITE_NAME = "ApplyNow India";
export const SITE_TAGLINE = "Sarkari Job Portal";
export const SITE_DESCRIPTION =
  "Discover verified Sarkari (government) job openings across India. Latest UPSC, SSC, Railways, Banking, Defence, and State PSC notifications, admit cards, results, answer keys, and syllabus.";

export const DEFAULT_KEYWORDS = [
  "Sarkari Job",
  "Sarkari Result",
  "Government Jobs India",
  "ApplyNow India",
  "UPSC Recruitment",
  "SSC Jobs",
  "Railway Jobs",
  "Banking Jobs",
  "Defence Jobs",
  "State PSC",
  "Admit Card",
  "Answer Key",
  "Exam Syllabus",
  "Latest Govt Jobs",
];

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getJobSlug(job: Pick<JobPosting, "id" | "title">): string {
  return `${slugify(job.title)}-${slugify(job.id)}`;
}

export function getJobPath(job: Pick<JobPosting, "id" | "title">): string {
  return `/jobs/${getJobSlug(job)}`;
}

export function getJobUrl(job: Pick<JobPosting, "id" | "title">): string {
  return `${SITE_URL}${getJobPath(job)}`;
}

export function findJobBySlug(slug: string): JobPosting | undefined {
  return JOB_POSTINGS.find(
    (job) => getJobSlug(job) === slug || job.id === slug
  );
}

export function parseIsoDate(dateStr: string): string | undefined {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) {
    return undefined;
  }
  return parsed.toISOString().split("T")[0];
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: `${SITE_NAME} — ${SITE_TAGLINE}`,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: "en-IN",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/explore?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildJobPostingJsonLd(job: JobPosting) {
  const datePosted = parseIsoDate(job.postedAt);
  const validThrough = parseIsoDate(job.deadline);
  const url = getJobUrl(job);
  const typeMeta = POST_TYPE_META[job.postType];

  const descriptionParts = [
    job.summary,
    `Organization: ${job.organization}.`,
    `Qualification: ${job.qualification}.`,
    `Vacancies: ${job.vacancies.toLocaleString("en-IN")}.`,
    `Pay: ${job.payLabel}.`,
    `Age Limit: ${job.ageLimit}.`,
    `Application Fee: ${job.applicationFee}.`,
    `Last Date: ${job.deadline}.`,
  ];

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: descriptionParts.join(" "),
    identifier: {
      "@type": "PropertyValue",
      name: job.organization,
      value: job.advtNo || job.id,
    },
    ...(datePosted ? { datePosted } : {}),
    ...(validThrough ? { validThrough: `${validThrough}T23:59:59+05:30` } : {}),
    employmentType: "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: job.organization,
      sameAs: job.officialUrl,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
        addressRegion: job.state,
        addressCountry: "IN",
      },
    },
    directApply: job.postType === "apply",
    url,
    industry: job.category,
    educationRequirements: job.qualification,
    totalJobOpenings: job.vacancies,
    additionalType: typeMeta.label,
  };
}
