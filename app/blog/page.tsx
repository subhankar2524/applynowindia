import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_CATEGORIES, BLOG_POSTS } from "./data";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Blog & Exam Guides | ${SITE_NAME}`,
  description:
    "In-depth Sarkari exam guides, study plans, application checklists, salary comparisons, and official notification updates for SSC, UPSC, Railways, and Banking.",
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/blog`,
    title: `Blog & Exam Guides | ${SITE_NAME}`,
    description:
      "In-depth Sarkari exam guides, study plans, application checklists, and notification updates.",
    siteName: SITE_NAME,
    locale: "en_IN",
  },
};

export default function BlogPage() {
  const [featured, ...restPosts] = BLOG_POSTS;

  return (
    <div className="min-h-dvh bg-[#fafafa] font-sans text-[#171717]">
      <header className="sticky top-0 z-20 border-b border-[#171717]/[0.08] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            ApplyNow <span className="text-red-500">India</span>
          </Link>
          <nav className="flex items-center gap-5 text-sm font-medium text-neutral-600">
            <Link href="/explore" className="hover:text-neutral-900">
              Explore Jobs
            </Link>
            <Link href="/blog" className="text-neutral-900">
              Blog
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Guides &amp; Updates
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            ApplyNow Blog
          </h1>
          <p className="mt-3 text-base leading-7 text-neutral-600">
            Detailed preparation roadmaps, application walkthroughs, and career
            comparisons to help you navigate government exams across India.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {BLOG_CATEGORIES.map((category, idx) => (
            <span
              key={category}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                idx === 0
                  ? "bg-slate-900 text-white"
                  : "border border-[#171717]/[0.08] bg-white text-neutral-700"
              }`}
            >
              {category}
            </span>
          ))}
        </div>

        {featured && (
          <section className="mt-8">
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-2xl border border-[#171717]/[0.08] bg-white shadow-sm transition-shadow hover:shadow-md md:grid-cols-2"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100 md:aspect-auto">
                <img
                  src={featured.imageUrl}
                  alt={featured.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                  <span className="rounded-full bg-slate-900 px-2.5 py-0.5 font-medium text-white">
                    Featured
                  </span>
                  <span>{featured.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.readTime}</span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-neutral-900 group-hover:text-slate-700">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-neutral-600">
                  {featured.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs text-neutral-500">
                  <span>
                    {featured.author} · {featured.publishedAt}
                  </span>
                  <span className="font-semibold text-neutral-900">
                    Read article →
                  </span>
                </div>
              </div>
            </Link>
          </section>
        )}

        <section className="mt-10">
          <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
            Latest Articles
          </h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {restPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#171717]/[0.08] bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-neutral-500">
                    <span className="font-medium text-neutral-800">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-neutral-900 group-hover:text-slate-700">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-neutral-600">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#171717]/[0.06] pt-3 text-xs text-neutral-500">
                    <span>{post.publishedAt}</span>
                    <span className="font-medium text-neutral-900">Read →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
