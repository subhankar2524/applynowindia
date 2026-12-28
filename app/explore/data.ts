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

export const JOB_POSTINGS: JobPosting[] = [
  {
    id: "ssc-cgl-2026",
    postType: "apply",
    title: "Combined Graduate Level (CGL) — Group B & C Posts",
    organization: "Staff Selection Commission (SSC)",
    category: "Central Govt",
    location: "Pan-India",
    state: "All India",
    qualification: "Graduate",
    vacancies: 14582,
    payLabel: "₹25,500 – ₹1,42,400",
    applicationStart: "26 Dec 2026",
    deadline: "18 Jan 2027",
    examDate: "Mar – Apr 2027",
    postedAt: "26 Dec 2026",
    closingInDays: 21,
    advtNo: "HQ-CGL/2026/04",
    ageLimit: "18 – 32 yrs (post-wise)",
    applicationFee: "Gen/OBC: ₹100 · SC/ST/Women: Nil",
    mode: "Online (OTR portal)",
    experience: "Fresher eligible",
    summary:
      "Recruitment for Inspector, Assistant Section Officer, Auditor, Accountant, and Tax Assistant posts across central ministries and departments.",
    eligibilityDetails: [
      "Bachelor's degree in any discipline from a recognised university",
      "Final-year candidates may apply subject to result before cutoff date",
      "Age relaxation applicable for OBC (3 yrs), SC/ST (5 yrs), and PwBD",
    ],
    selectionSteps: [
      "Tier-I Computer Based Examination",
      "Tier-II Paper & Skill Test (DEST)",
      "Document Verification & Final Allocation",
    ],
    importantLinks: [
      { label: "Official Notification PDF", url: "https://ssc.gov.in" },
      { label: "OTR Candidate Registration", url: "https://ssc.gov.in" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1000&q=80",
    officialUrl: "https://ssc.gov.in",
  },
  {
    id: "rrb-ntpc-admit-2026",
    postType: "admit",
    title: "NTPC Graduate Level — CBT-1 Admit Card & City Slip",
    organization: "Railway Recruitment Board (RRB)",
    category: "Railways",
    location: "Pan-India",
    state: "All India",
    qualification: "Graduate",
    vacancies: 8113,
    payLabel: "₹29,200 – ₹35,400",
    applicationStart: "14 Sep 2026",
    deadline: "12 Jan 2027",
    examDate: "15 – 28 Jan 2027",
    postedAt: "28 Dec 2026",
    closingInDays: 15,
    advtNo: "CEN 05/2026",
    ageLimit: "18 – 36 yrs",
    applicationFee: "Already closed",
    mode: "Computer Based Test (CBT)",
    experience: "Registered candidates",
    summary:
      "E-Call letters and exam city intimation slips are live for Station Master, Goods Train Manager, and Junior Account Assistant CBT-1 across 21 RRB zones.",
    eligibilityDetails: [
      "Carry printed e-Call Letter with original photo ID (Aadhaar / PAN / Voter ID)",
      "Check reporting time and gate closing time on the hall ticket",
      "SC/ST candidates may download free travel authority where applicable",
    ],
    selectionSteps: [
      "CBT-1 Screening Test",
      "CBT-2 Main Examination",
      "CBAT / Typing Skill Test & Medical",
    ],
    importantLinks: [
      { label: "Exam City Intimation Slip", url: "https://indianrailways.gov.in" },
      { label: "CBT-1 Mock Test Link", url: "https://indianrailways.gov.in" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1000&q=80",
    officialUrl: "https://indianrailways.gov.in",
  },
  {
    id: "ibps-po-result-2026",
    postType: "result",
    title: "Probationary Officer (CRP PO/MT-XVI) — Mains Result Out",
    organization: "Institute of Banking Personnel Selection",
    category: "Banking",
    location: "Pan-India",
    state: "All India",
    qualification: "Graduate",
    vacancies: 3955,
    payLabel: "₹48,480 – ₹85,920",
    applicationStart: "01 Aug 2026",
    deadline: "24 Jan 2027",
    examDate: "Interview: Feb 2027",
    postedAt: "27 Dec 2026",
    closingInDays: 27,
    advtNo: "CRP/PO-MT/XVI",
    ageLimit: "20 – 30 yrs",
    applicationFee: "Not applicable",
    mode: "Online login (Reg. No.)",
    experience: "Mains qualified candidates",
    summary:
      "Mains examination qualification status for Probationary Officers across participating public sector banks. Shortlisted candidates proceed to the Common Interview.",
    eligibilityDetails: [
      "Use Registration Number / Roll Number and Password / DOB to log in",
      "Sectional and overall scorecards will be published 7 days after result",
      "Keep semester mark sheets and caste certificates ready for interview",
    ],
    selectionSteps: [
      "Preliminary Online Examination",
      "Main Examination & Descriptive Paper",
      "Common Interview Round",
    ],
    importantLinks: [
      { label: "Check Mains Qualification Status", url: "https://www.ibps.in" },
      { label: "Interview Document Checklist", url: "https://www.ibps.in" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&w=1000&q=80",
    officialUrl: "https://www.ibps.in",
  },
  {
    id: "upsc-epfo-2026",
    postType: "apply",
    title: "Enforcement Officer / Accounts Officer",
    organization: "Union Public Service Commission (UPSC)",
    category: "Civil Services",
    location: "New Delhi / Pan-India",
    state: "Delhi",
    qualification: "Graduate",
    vacancies: 418,
    payLabel: "₹47,600 – ₹1,51,100",
    applicationStart: "21 Dec 2026",
    deadline: "30 Jan 2027",
    examDate: "May 2027 (Tentative)",
    postedAt: "21 Dec 2026",
    closingInDays: 33,
    advtNo: "51/2026",
    ageLimit: "Up to 30 yrs",
    applicationFee: "Gen/OBC: ₹25 · SC/ST/Women: Nil",
    mode: "Online (ORA portal)",
    experience: "Fresher eligible",
    summary:
      "Group B non-ministerial posts under the Employees' Provident Fund Organisation, Ministry of Labour and Employment.",
    eligibilityDetails: [
      "Bachelor's degree in any subject from a recognised university",
      "Desirable: diploma or experience in company law, labour law, or accounting",
      "Pay Level-8 in the 7th CPC pay matrix plus central allowances",
    ],
    selectionSteps: [
      "Offline Recruitment Test (Pen & Paper)",
      "Personal Interview at UPSC New Delhi",
      "Document Verification",
    ],
    importantLinks: [
      { label: "UPSC Detailed Notification", url: "https://upsc.gov.in" },
      { label: "ORA Apply Portal", url: "https://upsc.gov.in" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
    officialUrl: "https://upsc.gov.in",
  },
  {
    id: "drdo-scientist-2026",
    postType: "apply",
    title: "Scientist 'B' — Computer Science & Electronics",
    organization: "DRDO (Recruitment & Assessment Centre)",
    category: "Defence & R&D",
    location: "Bengaluru / Hyderabad",
    state: "Karnataka",
    qualification: "B.Tech / M.Tech",
    vacancies: 214,
    payLabel: "₹56,100 – ₹1,77,500",
    applicationStart: "19 Dec 2026",
    deadline: "08 Jan 2027",
    examDate: "Shortlist: Feb 2027",
    postedAt: "19 Dec 2026",
    closingInDays: 11,
    advtNo: "RAC/ADVT/149",
    ageLimit: "Up to 28 yrs (UR)",
    applicationFee: "Gen/OBC: ₹100 · SC/ST/Women: Nil",
    mode: "Online (RAC portal)",
    experience: "GATE score required",
    summary:
      "Direct recruitment in Defence Research & Development Service across avionics, radar signal processing, and secure systems laboratories.",
    eligibilityDetails: [
      "First-class Bachelor's degree in Engineering / Technology in relevant branch",
      "Valid GATE score in CS / EC / EE discipline",
      "Pay Level-10 (approx. ₹1,00,000/month gross in metro cities)",
    ],
    selectionSteps: [
      "Shortlisting via Valid GATE Score",
      "Personal Interview",
      "Medical & Security Clearance",
    ],
    importantLinks: [
      { label: "RAC Advertisement PDF", url: "https://rac.gov.in" },
      { label: "Branch-wise Vacancy Table", url: "https://rac.gov.in" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
    officialUrl: "https://rac.gov.in",
  },
  {
    id: "uppsc-ro-key-2026",
    postType: "answer_key",
    title: "Review Officer / ARO Prelims — Provisional Answer Key",
    organization: "Uttar Pradesh Public Service Commission",
    category: "State PSC",
    location: "Lucknow / Prayagraj",
    state: "Uttar Pradesh",
    qualification: "Graduate",
    vacancies: 411,
    payLabel: "₹44,900 – ₹1,51,100",
    applicationStart: "02 Nov 2026",
    deadline: "06 Jan 2027",
    examDate: "Objection window open",
    postedAt: "27 Dec 2026",
    closingInDays: 9,
    advtNo: "A-7/E-1/2026",
    ageLimit: "21 – 40 yrs",
    applicationFee: "No objection fee",
    mode: "PDF download & online objection",
    experience: "Prelims appeared candidates",
    summary:
      "Official provisional answer key for General Studies and General Hindi booklets (Series A, B, C, D). Candidates may submit objections with proof before 06 Jan 2027.",
    eligibilityDetails: [
      "Download the matching booklet series PDF before tallying answers",
      "Attach standard textbook reference for each objection submitted",
      "Final answer key releases along with Prelims result",
    ],
    selectionSteps: [
      "Preliminary Examination",
      "Main Written Examination",
      "Hindi Typing Test (ARO only)",
    ],
    importantLinks: [
      { label: "Download Series A–D Key PDF", url: "https://uppsc.up.nic.in" },
      { label: "Submit Online Objection", url: "https://uppsc.up.nic.in" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80",
    officialUrl: "https://uppsc.up.nic.in",
  },
  {
    id: "sbi-clerk-2026",
    postType: "apply",
    title: "Junior Associate (Customer Support & Sales)",
    organization: "State Bank of India (SBI)",
    category: "Banking",
    location: "Pan-India",
    state: "All India",
    qualification: "Graduate",
    vacancies: 8773,
    payLabel: "₹24,050 – ₹64,480",
    applicationStart: "25 Dec 2026",
    deadline: "16 Jan 2027",
    examDate: "Prelims: Feb 2027",
    postedAt: "25 Dec 2026",
    closingInDays: 19,
    advtNo: "CRPD/CR/2026-27/24",
    ageLimit: "20 – 28 yrs",
    applicationFee: "Gen/OBC: ₹750 · SC/ST/PwBD: Nil",
    mode: "Online (SBI Careers)",
    experience: "Fresher eligible",
    summary:
      "Clerical cadre recruitment for Junior Associate posts across State Bank of India branches in all circles.",
    eligibilityDetails: [
      "Graduation in any discipline from a recognised university",
      "Proficiency in the opted local language of the state/UT",
      "6 months probation period upon joining",
    ],
    selectionSteps: [
      "Preliminary Online Examination",
      "Main Examination",
      "Local Language Proficiency Test",
    ],
    importantLinks: [
      { label: "Circle-wise Vacancy PDF", url: "https://sbi.co.in/careers" },
      { label: "Online Registration Link", url: "https://sbi.co.in/careers" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80",
    officialUrl: "https://sbi.co.in/careers",
  },
  {
    id: "ssc-chsl-syllabus-2026",
    postType: "syllabus",
    title: "Combined Higher Secondary Level (CHSL) — Exam Pattern & Syllabus",
    organization: "Staff Selection Commission (SSC)",
    category: "Central Govt",
    location: "Pan-India",
    state: "All India",
    qualification: "12th Pass",
    vacancies: 3712,
    payLabel: "₹19,900 – ₹81,100",
    applicationStart: "23 Dec 2026",
    deadline: "29 Jan 2027",
    examDate: "Apr – May 2027",
    postedAt: "23 Dec 2026",
    closingInDays: 32,
    advtNo: "HQ-CHSL/2026/09",
    ageLimit: "18 – 27 yrs",
    applicationFee: "Gen/OBC: ₹100 · SC/ST/Women: Nil",
    mode: "PDF download",
    experience: "Fresher eligible",
    summary:
      "Updated Tier-I and Tier-II topic-wise syllabus, marking scheme, negative marking rules, and typing/skill test standards for LDC, JSA, and DEO posts.",
    eligibilityDetails: [
      "Tier-I: 100 objective questions (200 marks), 60 minutes, 0.50 negative marking",
      "Tier-II: Maths, Reasoning, English, General Awareness, Computer & Typing Test",
      "Typing speed: 35 WPM in English or 30 WPM in Hindi for LDC/JSA",
    ],
    selectionSteps: [
      "Tier-I Objective Examination",
      "Tier-II Examination & Typing Test",
      "Document Verification",
    ],
    importantLinks: [
      { label: "Detailed Syllabus PDF", url: "https://ssc.gov.in" },
      { label: "Previous Year Question Papers", url: "https://ssc.gov.in" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1000&q=80",
    officialUrl: "https://ssc.gov.in",
  },
];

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
  "12th Pass",
  "Graduate",
  "B.Tech / M.Tech",
];

export const STATES = [
  "All locations",
  "All India",
  "Delhi",
  "Karnataka",
  "Uttar Pradesh",
];
