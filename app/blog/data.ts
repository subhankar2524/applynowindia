export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    text: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  imageUrl: string;
  tags: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
}

export const BLOG_CATEGORIES = [
  "All articles",
  "Exam Strategy",
  "Notifications",
  "Application Guide",
  "Career Insights",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-crack-ssc-cgl-2026-tier-1-and-tier-2",
    title: "How to Crack SSC CGL 2026: Complete Tier-I & Tier-II Study Plan",
    excerpt:
      "A practical 16-week roadmap covering Quantitative Aptitude, Reasoning, English, and General Awareness with weekly mock test targets for 14,582+ vacancies.",
    category: "Exam Strategy",
    publishedAt: "28 Dec 2026",
    readTime: "8 min read",
    author: "Ananya Verma",
    authorRole: "Senior Exam Analyst",
    imageUrl:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80",
    tags: ["SSC CGL", "Study Plan", "Tier-I", "Tier-II", "Central Govt"],
    keyTakeaways: [
      "Prioritize accuracy in Quantitative Aptitude and Reasoning before chasing speed.",
      "Revise Tier-II Computer Knowledge and DEST typing weekly—do not leave them for the final month.",
      "Take one full-length mock every Sunday and spend equal time analyzing mistakes.",
      "Keep a separate error notebook for idioms, static GK dates, and mensuration formulas.",
    ],
    sections: [
      {
        id: "exam-pattern",
        heading: "1. Understand the Updated Exam Pattern",
        paragraphs: [
          "SSC CGL 2026 continues with its two-tier Computer Based Examination structure. Tier-I is qualifying in nature, while final merit is decided strictly by Tier-II performance across Session-I papers.",
          "Because Tier-I carries 200 marks across 100 questions in 60 minutes, time management matters as much as conceptual clarity. You have roughly 36 seconds per question on average.",
        ],
        bullets: [
          "Tier-I: General Intelligence (25 Qs), General Awareness (25 Qs), Quantitative Aptitude (25 Qs), English (25 Qs).",
          "Negative marking: 0.50 marks per wrong answer in Tier-I and 1 mark per wrong answer in Tier-II Section-I & II.",
          "Tier-II includes the qualifying Data Entry Speed Test (DEST) on the same day.",
        ],
      },
      {
        id: "week-by-week",
        heading: "2. 16-Week Subject-Wise Roadmap",
        paragraphs: [
          "Divide your preparation into three phases: Foundation (Weeks 1–8), Speed & Previous Year Papers (Weeks 9–12), and Full-Length Mocks (Weeks 13–16).",
          "In the first phase, avoid random YouTube marathons. Pick one standard source per subject and finish all previous year questions from the last five SSC cycles.",
        ],
        callout: {
          title: "Pro Tip: The 60–30–10 Rule",
          text: "Spend 60% of your daily study hours on high-weightage topics (Arithmetic, Algebra, Geometry, Reading Comprehension), 30% on active revision, and 10% on current affairs and typing practice.",
        },
      },
      {
        id: "mock-analysis",
        heading: "3. How to Analyze Mock Tests Effectively",
        paragraphs: [
          "Most aspirants take dozens of mocks without improving their percentile. Real score jumps happen during post-test analysis.",
          "Categorize every incorrect or skipped question into three buckets: Concept Gap, Silly Mistake, or Time Pressure. Revisit your Concept Gap list every Wednesday before attempting the next mock.",
        ],
      },
    ],
  },
  {
    slug: "complete-guide-to-ssc-otr-and-government-job-forms",
    title: "Step-by-Step Guide: Avoiding Common Mistakes in Sarkari Job Forms",
    excerpt:
      "From One-Time Registration (OTR) to photo dimensions, signature formatting, and category certificates—make sure your application is never rejected.",
    category: "Application Guide",
    publishedAt: "25 Dec 2026",
    readTime: "6 min read",
    author: "Rohan Kulkarni",
    authorRole: "Portal Editor",
    imageUrl:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    tags: ["OTR", "Application Form", "Documents", "SSC", "UPSC"],
    keyTakeaways: [
      "Keep your name, parent names, and date of birth identical across Aadhaar, 10th certificate, and OTR.",
      "Always check the latest notification's photo size and live-capture instructions.",
      "Save a PDF copy of your final submitted form and fee receipt immediately after payment.",
    ],
    sections: [
      {
        id: "otr-prep",
        heading: "1. Prepare Your Document Folder Before Starting",
        paragraphs: [
          "Last-minute form filling leads to typos and server timeouts. Before portals open, create a single folder on your phone or laptop containing scanned copies of your Matriculation certificate, graduation mark sheets, photo ID, and category certificate.",
        ],
        bullets: [
          "Verify validity dates for OBC-NCL and EWS certificates against the notification cutoff.",
          "Use an email address and mobile number you plan to keep active for the next two years.",
          "Double-check your preferred exam city centers before final submission.",
        ],
      },
      {
        id: "photo-signature",
        heading: "2. Photo & Signature Formatting Checklist",
        paragraphs: [
          "Blurred photos and inverted signatures remain the number one cause of provisional rejection across SSC, RRB, and State PSC recruitments.",
          "Use a plain light background, avoid spectacles with glare or caps, and sign in dark blue or black ink on unruled white paper.",
        ],
      },
    ],
  },
  {
    slug: "rrb-ntpc-vs-ssc-chsl-which-should-you-choose",
    title: "RRB NTPC vs SSC CHSL: Salary, Posting & Career Growth Compared",
    excerpt:
      "A clear side-by-side comparison of job profile, 7th CPC pay levels, transfer policies, and exam difficulty so you can focus your energy on the right exam.",
    category: "Career Insights",
    publishedAt: "22 Dec 2026",
    readTime: "7 min read",
    author: "Meera Nair",
    authorRole: "Career Advisor",
    imageUrl:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80",
    tags: ["RRB NTPC", "SSC CHSL", "Salary", "Comparison"],
    keyTakeaways: [
      "RRB NTPC offers higher entry pay for graduate posts like Station Master along with railway travel perks.",
      "SSC CHSL generally offers predictable desk-based office hours and strong work-life balance.",
      "Both exams share significant syllabus overlap in Maths, Reasoning, and General Awareness.",
    ],
    sections: [
      {
        id: "pay-and-perks",
        heading: "1. Pay Scale and Allowances",
        paragraphs: [
          "Under the 7th Pay Commission, both organisations offer DA, HRA (based on X/Y/Z city classification), and Transport Allowance. Railway employees additionally receive free passes and PTOs for family travel.",
        ],
      },
      {
        id: "work-profile",
        heading: "2. Work Profile & Shift Timings",
        paragraphs: [
          "Operational roles in Railways—such as Station Master or Goods Train Manager—may involve rotational shifts. By contrast, SSC CHSL roles like LDC, JSA, and DEO usually follow a standard five-day central secretariat schedule.",
        ],
        callout: {
          title: "Can You Prepare for Both Together?",
          text: "Yes. If you build a strong base in Arithmetic, Reasoning, and Static GK, you only need to add English comprehension practice for SSC CHSL and extra Science/Current Affairs depth for RRB NTPC.",
        },
      },
    ],
  },
  {
    slug: "ibps-po-interview-checklist-2027",
    title: "IBPS PO Mains Result Out: Common Interview Document & Prep Checklist",
    excerpt:
      "Shortlisted for the February 2027 Common Interview? Use this checklist to organize your documents and prepare for banking awareness questions.",
    category: "Notifications",
    publishedAt: "27 Dec 2026",
    readTime: "5 min read",
    author: "Ananya Verma",
    authorRole: "Senior Exam Analyst",
    imageUrl:
      "https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&w=1200&q=80",
    tags: ["IBPS PO", "Interview", "Banking", "Result"],
    keyTakeaways: [
      "Carry original and self-attested copies of your online application form and interview call letter.",
      "Review current RBI repo rate, inflation trends, and recent financial inclusion schemes.",
      "Prepare a concise 60-second introduction connecting your graduation degree to banking.",
    ],
    sections: [
      {
        id: "documents",
        heading: "1. Mandatory Documents for Verification",
        paragraphs: [
          "Candidates must present original documents along with one set of self-attested photocopies at the interview venue. Missing caste or graduation certificates can lead to disqualification.",
        ],
        bullets: [
          "Valid printout of the IBPS PO Interview Call Letter and Online Application Form.",
          "Proof of Date of Birth (10th certificate or Birth Certificate).",
          "All semester mark sheets and provisional/final degree certificate.",
          "Photo identity proof (Aadhaar, PAN, Passport, or Voter ID).",
        ],
      },
      {
        id: "topics",
        heading: "2. High-Frequency Interview Topics",
        paragraphs: [
          "Panels usually ask a blend of personal background questions, basic economics, and practical banking scenarios such as NPA management, KYC compliance, and digital payment security.",
        ],
      },
    ],
  },
];

export function findBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
