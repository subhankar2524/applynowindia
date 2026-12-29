import { JOBS_2026_11 } from "./2026-11";
import { JOBS_2026_12 } from "./2026-12";
import type { JobPosting } from "./types";

export {
  CATEGORIES,
  POST_TYPE_FILTERS,
  POST_TYPE_META,
  QUALIFICATIONS,
  STATES,
  type ImportantLink,
  type JobPosting,
  type PostType,
  type PostTypeMeta,
} from "./types";

export const JOB_POSTINGS_BY_MONTH: Record<string, JobPosting[]> = {
  "2026-12": JOBS_2026_12,
  "2026-11": JOBS_2026_11,
};

export const JOB_MONTHS = Object.keys(JOB_POSTINGS_BY_MONTH).sort((a, b) =>
  b.localeCompare(a)
);

export const JOB_POSTINGS: JobPosting[] = JOB_MONTHS.flatMap(
  (month) => JOB_POSTINGS_BY_MONTH[month]
);
