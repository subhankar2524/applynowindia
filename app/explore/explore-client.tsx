"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useMemo, useState, useSyncExternalStore } from "react";

const SAVED_POSTS_KEY = "applynow_saved_posts";
const EMPTY_SAVED: string[] = [];
const savedListeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY_SAVED;

function getSavedSnapshot(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_POSTS_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      const parsed = raw ? JSON.parse(raw) : [];
      cachedParsed = Array.isArray(parsed)
        ? parsed.filter((v): v is string => typeof v === "string")
        : EMPTY_SAVED;
    }
    return cachedParsed;
  } catch {
    return EMPTY_SAVED;
  }
}

function subscribeSaved(callback: () => void) {
  savedListeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    savedListeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function writeSavedPosts(ids: string[]) {
  try {
    const raw = JSON.stringify(ids);
    cachedRaw = raw;
    cachedParsed = ids;
    window.localStorage.setItem(SAVED_POSTS_KEY, raw);
  } catch {
    // Ignore storage write errors
  }
  savedListeners.forEach((listener) => listener());
}
import {
  CATEGORIES,
  JOB_POSTINGS,
  POST_TYPE_FILTERS,
  POST_TYPE_META,
  QUALIFICATIONS,
  STATES,
  type JobPosting,
  type PostType,
} from "./data";
import { getJobUrl } from "@/lib/seo";

type SortOption = "closing" | "vacancies" | "newest";
type TypeFilter = "all" | PostType;

function SearchIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0 text-[#737373]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function SidebarIcon({ side = "left" }: { side?: "left" | "right" }) {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d={side === "left" ? "M9 4v16" : "M15 4v16"} />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-4 w-4 shrink-0 text-[#737373] transition-transform duration-150 ${
        open ? "rotate-180" : ""
      }`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function BookmarkIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 4h12v16l-6-4-6 4V4z" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}

function FilterSection({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#171717]/[0.08] py-4 first:pt-0 last:border-b-0 last:pb-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-left text-[13px] font-medium text-[#171717] transition-colors hover:text-[#525252] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
      >
        <span>{title}</span>
        <ChevronIcon open={open} />
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

function PostTypeBadge({ postType }: { postType: PostType }) {
  const meta = POST_TYPE_META[postType];
  return (
    <span className="text-xs font-bold text-[#171717] underline decoration-[#171717] decoration-2 underline-offset-4">
      {meta.label}
    </span>
  );
}

export default function ExploreClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const paramCategory = searchParams.get("category");
  const categoryFilter =
    paramCategory && CATEGORIES.includes(paramCategory)
      ? paramCategory
      : CATEGORIES[0];

  const paramType = searchParams.get("type");
  const typeFilter: TypeFilter =
    paramType && paramType in POST_TYPE_META
      ? (paramType as PostType)
      : "all";

  const paramJob = searchParams.get("job");

  const [query, setQuery] = useState("");
  const [qualification, setQualification] = useState(QUALIFICATIONS[0]);
  const [stateFilter, setStateFilter] = useState(STATES[0]);
  const [sortBy, setSortBy] = useState<SortOption>("closing");
  const [savedOnly, setSavedOnly] = useState(false);
  const savedList = useSyncExternalStore(
    subscribeSaved,
    getSavedSnapshot,
    () => EMPTY_SAVED
  );
  const savedIds = useMemo(() => new Set(savedList), [savedList]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [previewOpen, setPreviewOpen] = useState(true);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedId = useMemo(() => {
    if (paramJob && JOB_POSTINGS.some((job) => job.id === paramJob)) {
      return paramJob;
    }
    return JOB_POSTINGS[0].id;
  }, [paramJob]);

  const updateParam = (key: string, value: string, defaultValue: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === defaultValue) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    const qs = params.toString();
    router.replace(qs ? `/explore?${qs}` : "/explore", { scroll: false });
  };

  const selectJob = (jobId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("job", jobId);
    router.replace(`/explore?${params.toString()}`, { scroll: false });
    if (!previewOpen) setPreviewOpen(true);
    setMobileSheetOpen(true);
  };

  const getPreviewShareUrl = (jobId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("job", jobId);
    return `${window.location.origin}/explore?${params.toString()}`;
  };

  const copyPreviewLink = async (jobId: string) => {
    const url = getPreviewShareUrl(jobId);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(jobId);
      window.setTimeout(() => {
        setCopiedId((current) => (current === jobId ? null : current));
      }, 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopiedId(jobId);
      window.setTimeout(() => {
        setCopiedId((current) => (current === jobId ? null : current));
      }, 2000);
    }
  };

  const toggleSave = (id: string) => {
    const next = new Set(savedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    writeSavedPosts(Array.from(next));
  };

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = JOB_POSTINGS.filter((job) => {
      if (typeFilter !== "all" && job.postType !== typeFilter) return false;
      if (categoryFilter !== CATEGORIES[0] && job.category !== categoryFilter) {
        return false;
      }
      if (savedOnly && !savedIds.has(job.id)) return false;
      if (
        qualification !== QUALIFICATIONS[0] &&
        job.qualification !== qualification
      ) {
        return false;
      }
      if (stateFilter !== STATES[0] && job.state !== stateFilter) return false;
      if (q) {
        const haystack =
          `${job.title} ${job.organization} ${job.category} ${job.location} ${job.qualification} ${job.summary} ${POST_TYPE_META[job.postType].label}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "closing") {
        const aClosed = a.closingInDays < 0;
        const bClosed = b.closingInDays < 0;
        if (aClosed !== bClosed) return aClosed ? 1 : -1;
        return aClosed
          ? b.closingInDays - a.closingInDays
          : a.closingInDays - b.closingInDays;
      }
      if (sortBy === "vacancies") return b.vacancies - a.vacancies;
      const aTime = Date.parse(a.postedAt) || 0;
      const bTime = Date.parse(b.postedAt) || 0;
      return bTime - aTime;
    });
  }, [
    categoryFilter,
    query,
    qualification,
    savedIds,
    savedOnly,
    sortBy,
    stateFilter,
    typeFilter,
  ]);

  const activeJob: JobPosting | undefined =
    filteredJobs.find((j) => j.id === selectedId) ?? filteredJobs[0];

  const hasActiveFilters =
    Boolean(query) ||
    qualification !== QUALIFICATIONS[0] ||
    stateFilter !== STATES[0] ||
    categoryFilter !== CATEGORIES[0] ||
    typeFilter !== "all" ||
    savedOnly;

  const clearFilters = () => {
    setQuery("");
    setQualification(QUALIFICATIONS[0]);
    setStateFilter(STATES[0]);
    setSavedOnly(false);
    router.replace("/explore", { scroll: false });
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[#fafafa] font-sans text-[#171717]">
      {/* Top navigation bar — 56px light header */}
      <header className="sticky top-0 z-30 h-14 border-b border-[#171717]/[0.08] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-expanded={sidebarOpen}
              aria-label={sidebarOpen ? "Collapse filters" : "Expand filters"}
              title={sidebarOpen ? "Collapse filters" : "Expand filters"}
              className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40 ${
                sidebarOpen
                  ? "border-[#171717]/[0.12] bg-[#f4f4f5] text-[#171717]"
                  : "border-[#171717]/[0.08] bg-[#fafafa] text-[#525252] hover:bg-[#f4f4f5] hover:text-[#171717]"
              }`}
            >
              <SidebarIcon side="left" />
            </button>

            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#171717] text-white">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 17 12 4l7 13" />
                  <path d="M8.5 13h7" />
                </svg>
              </span>
              <span className="text-[15px] font-medium tracking-tight text-[#171717]">
                ApplyNow <span className="font-semibold text-[#dc2626]">India</span>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <label className="relative flex items-center">
              <span className="sr-only">Search posts</span>
              <span className="pointer-events-none absolute left-3">
                <SearchIcon />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                className="h-9 w-40 rounded-lg border border-[#171717]/[0.08] bg-[#f4f4f5] pl-9 pr-3 text-[13px] text-[#171717] placeholder:text-[#737373] transition-colors duration-150 focus:border-[#171717]/20 focus:bg-white focus:outline-none sm:w-60"
              />
            </label>

            <button
              type="button"
              onClick={() => setSavedOnly((prev) => !prev)}
              aria-pressed={savedOnly}
              className={`hidden h-9 items-center gap-2 rounded-lg border px-3 text-[13px] font-medium transition-colors duration-150 sm:flex ${
                savedOnly
                  ? "border-[#dc2626]/30 bg-[#dc2626]/[0.06] text-[#dc2626]"
                  : "border-[#171717]/[0.08] bg-white text-[#525252] hover:bg-[#f4f4f5] hover:text-[#171717]"
              }`}
            >
              <BookmarkIcon filled={savedOnly} />
              <span className=" text-xs tabular-nums">{savedIds.size}</span>
            </button>

            <button
              type="button"
              onClick={() => setPreviewOpen((prev) => !prev)}
              aria-expanded={previewOpen}
              aria-label={previewOpen ? "Collapse preview" : "Expand preview"}
              title={previewOpen ? "Collapse preview" : "Expand preview"}
              className={`hidden h-8 w-8 items-center justify-center rounded-lg border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40 lg:flex ${
                previewOpen
                  ? "border-[#171717]/[0.12] bg-[#f4f4f5] text-[#171717]"
                  : "border-[#171717]/[0.08] bg-[#fafafa] text-[#525252] hover:bg-[#f4f4f5] hover:text-[#171717]"
              }`}
            >
              <SidebarIcon side="right" />
            </button>
          </div>
        </div>
      </header>

      {/* Main 3-column layout: collapsible left filters + post feed + collapsible right preview */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-start gap-6 px-6 py-8 lg:flex-row">
        {/* Left collapsible filter panel */}
        {sidebarOpen && (
          <aside
            aria-label="Filters"
            className="w-full shrink-0 rounded-xl border border-[#171717]/[0.08] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] lg:sticky lg:top-20 lg:w-[248px]"
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#171717]/[0.08] pb-3">
              <span className="text-[13px] font-medium text-[#171717]">
                Filters
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs text-[#dc2626] transition-colors hover:text-[#b91c1c]"
                >
                  Reset
                </button>
              )}
            </div>

            <FilterSection title="Post type" defaultOpen>
              <div className="flex flex-col gap-1">
                {POST_TYPE_FILTERS.map((item) => {
                  const isActive = typeFilter === item.id;
                  const count =
                    item.id === "all"
                      ? JOB_POSTINGS.length
                      : JOB_POSTINGS.filter((j) => j.postType === item.id).length;
                  const activeTextClass =
                    "font-bold text-[#171717] underline decoration-[#171717] decoration-2 underline-offset-4";
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => updateParam("type", item.id, "all")}
                      className={`flex h-9 w-full items-center justify-between rounded-lg px-2.5 text-[13px] transition-colors duration-150 ${
                        isActive
                          ? "bg-[#f4f4f5]"
                          : "text-[#525252] hover:bg-[#fafafa] hover:text-[#171717]"
                      }`}
                    >
                      <span
                        className={`truncate ${
                          isActive ? activeTextClass : ""
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className=" text-xs text-[#737373] tabular-nums">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </FilterSection>

            <FilterSection title="Category" defaultOpen>
              <div className="flex flex-col gap-1">
                {CATEGORIES.map((item) => {
                  const isActive = categoryFilter === item;
                  const count =
                    item === CATEGORIES[0]
                      ? JOB_POSTINGS.length
                      : JOB_POSTINGS.filter((j) => j.category === item).length;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        updateParam("category", item, CATEGORIES[0])
                      }
                      className={`flex h-8 w-full items-center justify-between rounded-lg px-2.5 text-[13px] transition-colors duration-150 ${
                        isActive
                          ? "bg-[#f4f4f5] font-medium text-[#171717]"
                          : "text-[#525252] hover:bg-[#fafafa] hover:text-[#171717]"
                      }`}
                    >
                      <span className="truncate">{item}</span>
                      <span className=" text-xs text-[#737373] tabular-nums">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </FilterSection>

            <FilterSection title="Qualification" defaultOpen={false}>
              <div className="flex flex-col gap-1">
                {QUALIFICATIONS.map((item) => {
                  const isActive = qualification === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setQualification(item)}
                      className={`flex h-8 w-full items-center rounded-lg px-2.5 text-left text-[13px] transition-colors duration-150 ${
                        isActive
                          ? "bg-[#f4f4f5] font-medium text-[#171717]"
                          : "text-[#525252] hover:bg-[#fafafa] hover:text-[#171717]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </FilterSection>

            <FilterSection title="Location" defaultOpen={false}>
              <select
                aria-label="Filter by location"
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="h-9 w-full rounded-lg border border-[#171717]/[0.08] bg-[#fafafa] px-3 text-[13px] text-[#171717] transition-colors duration-150 focus:border-[#171717]/20 focus:bg-white focus:outline-none"
              >
                {STATES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </FilterSection>

            <FilterSection title="Sort by" defaultOpen={false}>
              <select
                aria-label="Sort job posts"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-9 w-full rounded-lg border border-[#171717]/[0.08] bg-[#fafafa] px-3 text-[13px] text-[#171717] transition-colors duration-150 focus:border-[#171717]/20 focus:bg-white focus:outline-none"
              >
                <option value="closing">Closing soon</option>
                <option value="vacancies">Most vacancies</option>
                <option value="newest">Newest</option>
              </select>
            </FilterSection>
          </aside>
        )}

        {/* Center posts feed */}
        <main className="flex min-w-0 flex-1 flex-col gap-5">
          {/* Feed header */}
          <div className="flex flex-col gap-1 border-b border-[#171717]/[0.08] pb-5">
            <h1 className="text-[28px] font-medium leading-[1.15] tracking-tight text-[#171717]">
              {typeFilter !== "all"
                ? POST_TYPE_META[typeFilter].label
                : categoryFilter !== CATEGORIES[0]
                  ? `${categoryFilter} notices`
                  : "Explore Sarkari notices"}
            </h1>
            <p className="text-[14px] leading-5 text-[#525252]">
              New applications, admit cards, results, answer keys, and syllabus updates across India
            </p>
          </div>

          {/* Post cards feed */}
          {filteredJobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-[#171717]/[0.08] bg-white px-6 py-16 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <p className="text-[15px] font-medium text-[#171717]">
                No matching notices
              </p>
              <p className="max-w-sm text-[13px] text-[#525252]">
                Adjust your search or filters to see more updates
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-2 h-9 rounded-lg bg-[#171717] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#2a2a2a]"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filteredJobs.map((job) => {
                const meta = POST_TYPE_META[job.postType];
                const isSelected = activeJob?.id === job.id;
                const isSaved = savedIds.has(job.id);
                const isUrgent = job.closingInDays >= 0 && job.closingInDays <= 14;

                return (
                  <article
                    key={job.id}
                    onClick={() => selectJob(job.id)}
                    className={`relative cursor-pointer rounded-xl border bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors duration-150 ${
                      isSelected
                        ? "border-[#171717]/20"
                        : "border-[#171717]/[0.08] hover:border-[#171717]/[0.16]"
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-4 left-0 w-0.5 rounded-r bg-[#171717]"
                      />
                    )}

                    <div className="flex items-start justify-between gap-4">
                      <img
                        src={job.imageUrl}
                        alt={job.organization}
                        loading="lazy"
                        decoding="async"
                        className="hidden h-20 w-28 shrink-0 border border-[#171717]/[0.08] object-cover sm:block"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-[#525252]">
                          <PostTypeBadge postType={job.postType} />
                          <span>{job.category}</span>
                          <span className="text-[#737373]">·</span>
                          <span className="truncate">{job.organization}</span>
                          <span className="text-[#737373]">·</span>
                          <span className=" text-[#737373]">
                            {job.advtNo}
                          </span>
                        </div>

                        <h2 className="mt-2.5 text-[16px] font-medium leading-snug text-[#171717]">
                          <Link
                            href={getJobUrl(job)}
                            onClick={(e) => e.stopPropagation()}
                            className="hover:underline underline-offset-4"
                          >
                            {job.title}
                          </Link>
                        </h2>

                        <p className="mt-1.5 line-clamp-2 text-[13px] leading-5 text-[#525252]">
                          {job.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSave(job.id);
                        }}
                        aria-pressed={isSaved}
                        aria-label={isSaved ? "Remove bookmark" : "Save post"}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40 ${
                          isSaved
                            ? "border-[#dc2626]/30 bg-[#dc2626]/[0.06] text-[#dc2626]"
                            : "border-[#171717]/[0.08] bg-[#fafafa] text-[#525252] hover:bg-[#f4f4f5] hover:text-[#171717]"
                        }`}
                      >
                        <BookmarkIcon filled={isSaved} />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#171717]/[0.06] pt-3">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#525252]">
                        <span>{job.qualification}</span>
                        <span className="text-[#737373]">·</span>
                        <span className=" text-[#171717] tabular-nums">
                          {formatNumber(job.vacancies)} posts
                        </span>
                        <span className="text-[#737373]">·</span>
                        <span
                          className={` tabular-nums ${
                            isUrgent ? "text-[#dc2626]" : "text-[#737373]"
                          }`}
                        >
                          {job.deadline}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          href={getJobUrl(job)}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex h-8 items-center rounded-lg border border-[#171717]/[0.1] bg-white px-3 text-xs font-medium text-[#171717] transition-colors duration-150 hover:bg-[#fafafa]"
                        >
                          View details
                        </Link>
                        <a
                          href={job.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#171717]/[0.1] bg-[#fafafa] px-3 text-xs font-medium text-[#171717] transition-colors duration-150 hover:bg-[#171717] hover:text-white"
                        >
                          {meta.ctaLabel}
                          <ArrowUpRightIcon />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </main>

        {/* Right collapsible sticky preview panel */}
        {previewOpen && (
          <aside
            aria-label="Post preview"
            className="hidden w-[360px] shrink-0 lg:sticky lg:top-20 lg:block xl:w-[400px]"
          >
            {activeJob ? (
              <JobPreviewPanel
                job={activeJob}
                isSaved={savedIds.has(activeJob.id)}
                isCopied={copiedId === activeJob.id}
                onToggleSave={() => toggleSave(activeJob.id)}
                onCopyLink={() => copyPreviewLink(activeJob.id)}
                onClose={() => setPreviewOpen(false)}
              />
            ) : (
              <div className=" rounded-xl border border-[#171717]/[0.08] bg-white p-6 text-[13px] text-[#737373] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                Select a notice to inspect full dates, fees, eligibility, and official links
              </div>
            )}
          </aside>
        )}
      </div>

      {/* Mobile preview sheet */}
      {mobileSheetOpen && activeJob && (
        <div className="fixed inset-0 z-40 flex items-end bg-black/40 lg:hidden">
          <div className="max-h-[88dvh] w-full overflow-y-auto rounded-t-2xl border-t border-[#171717]/[0.08] bg-white p-5 shadow-lg">
            <JobPreviewPanel
              job={activeJob}
              isSaved={savedIds.has(activeJob.id)}
              isCopied={copiedId === activeJob.id}
              onToggleSave={() => toggleSave(activeJob.id)}
              onCopyLink={() => copyPreviewLink(activeJob.id)}
              onClose={() => setMobileSheetOpen(false)}
              embedded
            />
          </div>
        </div>
      )}
    </div>
  );
}

function JobPreviewPanel({
  job,
  isSaved,
  isCopied,
  onToggleSave,
  onCopyLink,
  onClose,
  embedded = false,
}: {
  job: JobPosting;
  isSaved: boolean;
  isCopied: boolean;
  onToggleSave: () => void;
  onCopyLink: () => void;
  onClose: () => void;
  embedded?: boolean;
}) {
  const meta = POST_TYPE_META[job.postType];

  return (
    <div
      className={
        embedded
          ? "flex flex-col gap-5"
          : "flex max-h-[calc(100dvh-6rem)] flex-col gap-5 overflow-y-auto rounded-xl border border-[#171717]/[0.08] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
      }
    >
      {/* Top badges + close */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#525252]">
          <PostTypeBadge postType={job.postType} />
          <span>{job.category}</span>
          <span className="text-[#737373]">·</span>
          <span className=" text-[#737373]">{job.advtNo}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#737373] transition-colors hover:bg-[#f4f4f5] hover:text-[#171717]"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Cover image */}
      <div className="overflow-hidden border border-[#171717]/[0.08]">
        <img
          src={job.imageUrl}
          alt={job.organization}
          decoding="async"
          className="aspect-[16/9] w-full object-cover"
        />
      </div>

      {/* Title & org */}
      <div className="flex flex-col gap-1">
        <h2 className="text-[18px] font-medium leading-snug text-[#171717]">
          {job.title}
        </h2>
        <p className="text-[13px] text-[#525252]">{job.organization}</p>
      </div>

      {/* Primary dynamic action */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <a
            href={job.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#171717] px-4 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-[#2a2a2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
          >
            {meta.ctaLabel}
            <ArrowUpRightIcon />
          </a>
          <button
            type="button"
            onClick={onCopyLink}
            aria-label={isCopied ? "Link copied" : "Copy preview link"}
            title={isCopied ? "Link copied" : "Copy preview link"}
            className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40 ${
              isCopied
                ? "border-emerald-600/30 bg-emerald-50 text-emerald-700"
                : "border-[#171717]/[0.08] bg-[#fafafa] text-[#525252] hover:bg-[#f4f4f5] hover:text-[#171717]"
            }`}
          >
            {isCopied ? <CheckIcon /> : <LinkIcon />}
          </button>
          <button
            type="button"
            onClick={onToggleSave}
            aria-pressed={isSaved}
            aria-label={isSaved ? "Remove from saved" : "Save post"}
            className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40 ${
              isSaved
                ? "border-[#dc2626]/30 bg-[#dc2626]/[0.06] text-[#dc2626]"
                : "border-[#171717]/[0.08] bg-[#fafafa] text-[#525252] hover:bg-[#f4f4f5] hover:text-[#171717]"
            }`}
          >
            <BookmarkIcon filled={isSaved} />
          </button>
        </div>
        <Link
          href={getJobUrl(job)}
          className="flex h-9 w-full items-center justify-center rounded-lg border border-[#171717]/[0.1] bg-[#fafafa] px-4 text-[13px] font-medium text-[#171717] transition-colors duration-150 hover:bg-[#f4f4f5]"
        >
          Open full details page →
        </Link>
      </div>

      {/* Key details grid */}
      <dl className="grid grid-cols-2 gap-x-4 gap-y-4 rounded-lg bg-[#fafafa] p-4">
        <div>
          <dt className="text-xs text-[#737373]">Pay scale</dt>
          <dd className="mt-1 text-[13px] font-medium text-[#171717] tabular-nums">
            {job.payLabel}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-[#737373]">Vacancies</dt>
          <dd className="mt-1 text-[13px] font-medium text-[#171717] tabular-nums">
            {formatNumber(job.vacancies)} posts
          </dd>
        </div>
        <div>
          <dt className="text-xs text-[#737373]">Age limit</dt>
          <dd className="mt-1 text-[13px] text-[#171717]">{job.ageLimit}</dd>
        </div>
        <div>
          <dt className="text-xs text-[#737373]">Qualification</dt>
          <dd className="mt-1 text-[13px] text-[#171717]">{job.qualification}</dd>
        </div>
        <div className="col-span-2 border-t border-[#171717]/[0.06] pt-3">
          <dt className="text-xs text-[#737373]">Application fee</dt>
          <dd className="mt-1 text-[13px] text-[#171717]">{job.applicationFee}</dd>
        </div>
      </dl>

      {/* Important dates */}
      <div className="flex flex-col gap-2">
        <h3 className="text-xs font-medium text-[#737373]">Important dates</h3>
        <dl className="divide-y divide-[#171717]/[0.06] rounded-lg border border-[#171717]/[0.08] px-4">
          <div className="flex items-center justify-between py-2.5 text-[13px]">
            <dt className="text-[#525252]">Started on</dt>
            <dd className=" text-[#171717] tabular-nums">
              {job.applicationStart}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5 text-[13px]">
            <dt className="text-[#525252]">Last date</dt>
            <dd
              className={` font-medium tabular-nums ${
                job.closingInDays >= 0 && job.closingInDays <= 14
                  ? "text-[#dc2626]"
                  : "text-[#171717]"
              }`}
            >
              {job.deadline}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5 text-[13px]">
            <dt className="text-[#525252]">Exam / next stage</dt>
            <dd className=" text-[#171717] tabular-nums">
              {job.examDate}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5 text-[13px]">
            <dt className="text-[#525252]">Mode</dt>
            <dd className="text-[#171717]">{job.mode}</dd>
          </div>
        </dl>
      </div>

      {/* Overview */}
      <div className="flex flex-col gap-2">
        <h3 className="text-xs font-medium text-[#737373]">Overview</h3>
        <p className="text-[13px] leading-5 text-[#525252]">{job.summary}</p>
      </div>

      {/* Eligibility & notes */}
      <div className="flex flex-col gap-2">
        <h3 className="text-xs font-medium text-[#737373]">Key notes</h3>
        <ul className="flex flex-col gap-1.5">
          {job.eligibilityDetails.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-[13px] leading-5 text-[#171717]"
            >
              <span className="text-[#737373]" aria-hidden="true">
                –
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Selection process */}
      <div className="flex flex-col gap-2">
        <h3 className="text-xs font-medium text-[#737373]">Selection process</h3>
        <ol className="flex flex-col gap-1.5">
          {job.selectionSteps.map((step, index) => (
            <li
              key={step}
              className="flex items-start gap-2.5 text-[13px] text-[#171717]"
            >
              <span className="mt-0.5 text-xs text-[#737373] tabular-nums">
                {index + 1}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Important links */}
      <div className="flex flex-col gap-2 border-t border-[#171717]/[0.08] pt-4">
        <h3 className="text-xs font-medium text-[#737373]">Important links</h3>
        <div className="flex flex-col gap-1.5">
          {job.importantLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 items-center justify-between rounded-lg border border-[#171717]/[0.08] bg-[#fafafa] px-3 text-[13px] text-[#171717] transition-colors duration-150 hover:bg-[#f4f4f5]"
            >
              <span className="truncate">{link.label}</span>
              <ArrowUpRightIcon />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
