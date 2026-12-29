import {
  CATEGORIES,
  JOB_POSTINGS,
  type JobPosting,
  type PostType,
} from "@/app/explore/data";
import { SITE_NAME, SITE_URL, getJobUrl, parseIsoDate, slugify } from "@/lib/seo";

export type CategoryKind = "type" | "sector";

export interface CategoryPageDef {
  slug: string;
  kind: CategoryKind;
  name: string;
  shortLabel: string;
  description: string;
  keywords: string[];
  postType?: PostType;
  categoryName?: string;
}

const POST_TYPE_CATEGORY_DEFS: CategoryPageDef[] = [
  {
    slug: "latest-jobs",
    kind: "type",
    postType: "apply",
    name: "Latest Government Jobs",
    shortLabel: "New Apply",
    description:
      "Browse active Sarkari job notifications and online application forms across UPSC, SSC, Railways, Banking, Defence, and State PSC.",
    keywords: [
      "Latest Sarkari Jobs",
      "Government Jobs Online Form",
      "Sarkari Naukri Apply Online",
      "New Govt Vacancies India",
    ],
  },
  {
    slug: "admit-cards",
    kind: "type",
    postType: "admit",
    name: "Admit Cards & City Slips",
    shortLabel: "Admit Card",
    description:
      "Download official exam admit cards, e-call letters, hall tickets, and exam city intimation slips for upcoming government exams.",
    keywords: [
      "Sarkari Admit Card",
      "Exam Hall Ticket Download",
      "Call Letter",
      "Exam City Slip",
    ],
  },
  {
    slug: "results",
    kind: "type",
    postType: "result",
    name: "Sarkari Results & Merit Lists",
    shortLabel: "Result",
    description:
      "Check latest government exam results, qualification status, scorecards, cut-off marks, and final merit lists across India.",
    keywords: [
      "Sarkari Result",
      "Govt Exam Result",
      "Merit List",
      "Scorecard Download",
    ],
  },
  {
    slug: "answer-keys",
    kind: "type",
    postType: "answer_key",
    name: "Official Answer Keys",
    shortLabel: "Answer Key",
    description:
      "Access official provisional and final answer keys, question booklets, and online objection links for recent Sarkari exams.",
    keywords: [
      "Sarkari Answer Key",
      "Official Answer Key PDF",
      "Exam Objection Link",
    ],
  },
  {
    slug: "syllabus",
    kind: "type",
    postType: "syllabus",
    name: "Exam Syllabus & Patterns",
    shortLabel: "Syllabus",
    description:
      "Review updated exam patterns, topic-wise syllabus PDFs, marking schemes, and selection stage details for major government exams.",
    keywords: [
      "Sarkari Exam Syllabus",
      "Exam Pattern PDF",
      "Selection Process",
    ],
  },
];

const SECTOR_META: Record<
  string,
  { slug: string; name: string; description: string; keywords: string[] }
> = {
  "Central Govt": {
    slug: "central-govt",
    name: "Central Government Jobs",
    description:
      "Verified central ministry and SSC recruitment notices, admit cards, results, and syllabus updates across India.",
    keywords: ["Central Govt Jobs", "SSC Recruitment", "Ministry Vacancies"],
  },
  Railways: {
    slug: "railways",
    name: "Railway Jobs & RRB Updates",
    description:
      "Latest Railway Recruitment Board (RRB) notifications, NTPC & Group D admit cards, exam city slips, and results.",
    keywords: ["Railway Jobs", "RRB Recruitment", "Indian Railways Vacancy"],
  },
  Banking: {
    slug: "banking",
    name: "Banking Jobs & IBPS / SBI Updates",
    description:
      "Current public sector bank recruitment notices, IBPS PO/Clerk results, SBI vacancies, and interview updates.",
    keywords: ["Banking Jobs", "IBPS Recruitment", "SBI Clerk", "SBI PO"],
  },
  "Civil Services": {
    slug: "civil-services",
    name: "Civil Services & UPSC Updates",
    description:
      "Union Public Service Commission (UPSC) recruitment advertisements, EPFO notices, exam schedules, and results.",
    keywords: ["UPSC Jobs", "Civil Services India", "UPSC Recruitment"],
  },
  "Defence & R&D": {
    slug: "defence-rd",
    name: "Defence & R&D Jobs",
    description:
      "Engineering, scientist, and defence recruitment updates from DRDO, armed forces, and research laboratories.",
    keywords: ["Defence Jobs", "DRDO Recruitment", "Scientist B Vacancy"],
  },
  "State PSC": {
    slug: "state-psc",
    name: "State PSC Jobs & Updates",
    description:
      "State Public Service Commission notifications, RO/ARO answer keys, prelims results, and state-level government jobs.",
    keywords: ["State PSC Jobs", "UPPSC", "State Govt Vacancies"],
  },
};

const SECTOR_CATEGORY_DEFS: CategoryPageDef[] = CATEGORIES.filter(
  (category) => category !== "All categories"
).map((category) => {
  const custom = SECTOR_META[category];
  return {
    slug: custom?.slug ?? slugify(category),
    kind: "sector",
    categoryName: category,
    name: custom?.name ?? `${category} Jobs`,
    shortLabel: category,
    description:
      custom?.description ??
      `Browse verified ${category} government job notifications, admit cards, results, answer keys, and syllabus updates.`,
    keywords: custom?.keywords ?? [`${category} Jobs`, "Sarkari Job"],
  };
});

export const CATEGORY_PAGES: CategoryPageDef[] = [
  ...POST_TYPE_CATEGORY_DEFS,
  ...SECTOR_CATEGORY_DEFS,
];

export const POST_TYPE_CATEGORIES: CategoryPageDef[] = POST_TYPE_CATEGORY_DEFS;
export const SECTOR_CATEGORIES: CategoryPageDef[] = SECTOR_CATEGORY_DEFS;

export function getCategorySlugForPostType(postType: PostType): string {
  const match = POST_TYPE_CATEGORY_DEFS.find((def) => def.postType === postType);
  return match?.slug ?? "latest-jobs";
}

export function getCategorySlugForName(categoryName: string): string {
  const match = SECTOR_CATEGORY_DEFS.find(
    (def) => def.categoryName === categoryName
  );
  return match?.slug ?? slugify(categoryName);
}

export function getCategoryPath(slug: string): string {
  return `/category/${slug}`;
}

export function getCategoryUrl(slug: string): string {
  return `${SITE_URL}${getCategoryPath(slug)}`;
}

export function findCategoryBySlug(slug: string): CategoryPageDef | undefined {
  return CATEGORY_PAGES.find((def) => def.slug === slug);
}

export function getJobsForCategory(category: CategoryPageDef): JobPosting[] {
  return JOB_POSTINGS.filter((job) => {
    if (category.kind === "type") {
      return job.postType === category.postType;
    }
    return job.category === category.categoryName;
  }).sort((a, b) => {
    const aClosed = a.closingInDays < 0;
    const bClosed = b.closingInDays < 0;
    if (aClosed !== bClosed) return aClosed ? 1 : -1;
    return aClosed
      ? b.closingInDays - a.closingInDays
      : a.closingInDays - b.closingInDays;
  });
}

export function getLatestDateForJobs(jobs: JobPosting[]): Date | undefined {
  let latestTime = 0;
  for (const job of jobs) {
    const iso = parseIsoDate(job.postedAt);
    if (!iso) continue;
    const timestamp = new Date(iso).getTime();
    if (timestamp > latestTime) {
      latestTime = timestamp;
    }
  }
  return latestTime > 0 ? new Date(latestTime) : undefined;
}

export function buildCollectionPageJsonLd(
  category: CategoryPageDef,
  jobs: JobPosting[]
) {
  const url = getCategoryUrl(category.slug);

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name} — ${SITE_NAME}`,
    description: category.description,
    url,
    inLanguage: "en-IN",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: jobs.length,
      itemListElement: jobs.map((job, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: job.title,
        url: getJobUrl(job),
      })),
    },
  };
}
