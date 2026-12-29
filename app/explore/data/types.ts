export type PostType =
  | "apply"
  | "admit"
  | "result"
  | "answer_key"
  | "syllabus";

export interface PostTypeMeta {
  id: PostType;
  label: string;
  ctaLabel: string;
}

export const POST_TYPE_META: Record<PostType, PostTypeMeta> = {
  apply: {
    id: "apply",
    label: "New Apply",
    ctaLabel: "Apply online",
  },
  admit: {
    id: "admit",
    label: "Admit Card",
    ctaLabel: "Download admit card",
  },
  result: {
    id: "result",
    label: "Result",
    ctaLabel: "Check result",
  },
  answer_key: {
    id: "answer_key",
    label: "Answer Key",
    ctaLabel: "View answer key",
  },
  syllabus: {
    id: "syllabus",
    label: "Syllabus",
    ctaLabel: "Download syllabus",
  },
};

export const POST_TYPE_FILTERS: { id: "all" | PostType; label: string }[] = [
  { id: "all", label: "All types" },
  { id: "apply", label: "New Apply" },
  { id: "admit", label: "Admit Card" },
  { id: "result", label: "Result" },
  { id: "answer_key", label: "Answer Key" },
  { id: "syllabus", label: "Syllabus" },
];

export interface ImportantLink {
  label: string;
  url: string;
}

export interface JobPosting {
  id: string;
  postType: PostType;
  title: string;
  organization: string;
  category: string;
  location: string;
  state: string;
  qualification: string;
  vacancies: number;
  payLabel: string;
  applicationStart: string;
  deadline: string;
  examDate: string;
  postedAt: string;
  closingInDays: number;
  advtNo: string;
  ageLimit: string;
  applicationFee: string;
  mode: string;
  experience: string;
  summary: string;
  eligibilityDetails: string[];
  selectionSteps: string[];
  importantLinks: ImportantLink[];
  imageUrl: string;
  officialUrl: string;
}

export const CATEGORIES = [
  "All categories",
  "Central Govt",
  "Railways",
  "Banking",
  "Civil Services",
  "Defence & R&D",
  "State PSC",
];

export const QUALIFICATIONS = [
  "All qualifications",
  "10th / ITI",
  "12th Pass",
  "Graduate",
  "Diploma / B.Tech",
  "B.Tech / M.Tech",
];

export const STATES = [
  "All locations",
  "All India",
  "Delhi",
  "Karnataka",
  "Madhya Pradesh",
  "Uttar Pradesh",
];
