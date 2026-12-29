import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, findBlogBySlug } from "../data";
import { SITE_NAME, SITE_URL, buildBreadcrumbJsonLd } from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = findBlogBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: `${post.title} | ${SITE_NAME}`,
    description: post.excerpt,
    keywords: [...post.tags, post.category, SITE_NAME],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.excerpt,
      siteName: SITE_NAME,
      locale: "en_IN",
      images: [{ url: post.imageUrl, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.imageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = findBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const url = `${SITE_URL}/blog/${post.slug}`;
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(
    0,
    2,
  );

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.imageUrl,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: url,
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Blog", url: `${SITE_URL}/blog` },
    { name: post.title, url },
  ]);

  return (
    <div className="min-h-dvh bg-[#fafafa] font-sans text-[#171717]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="sticky top-0 z-20 border-b border-[#171717]/[0.08] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            ApplyNow <span className="text-red-500">India</span>
          </Link>
          <div className="flex items-center gap-5 text-sm font-medium text-neutral-600">
            <Link href="/explore" className="hover:text-neutral-900">
              Explore Jobs
            </Link>
            <Link href="/blog" className="text-neutral-900">
              ← All Articles
            </Link>
          </div>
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
              <Link href="/blog" className="hover:text-neutral-900">
                Blog
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-neutral-800">{post.title}</li>
          </ol>
        </nav>

        <article className="overflow-hidden rounded-2xl border border-[#171717]/[0.08] bg-white shadow-sm">
          <div className="aspect-[16/8] w-full overflow-hidden bg-neutral-100">
            <img
              src={post.imageUrl}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
              <span className="rounded-full bg-slate-900 px-3 py-1 font-medium text-white">
                {post.category}
              </span>
              <span>{post.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl sm:leading-tight">
              {post.title}
            </h1>

            <p className="mt-3 text-base leading-7 text-neutral-600">
              {post.excerpt}
            </p>

            <div className="mt-5 flex items-center gap-3 border-y border-[#171717]/[0.06] py-4 text-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
                {post.author
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <p className="font-medium text-neutral-900">{post.author}</p>
                <p className="text-xs text-neutral-500">{post.authorRole}</p>
              </div>
            </div>

            <section className="mt-6 rounded-xl border border-[#171717]/[0.06] bg-neutral-50 p-5">
              <h2 className="text-sm font-semibold text-neutral-900">
                Key Takeaways
              </h2>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-6 text-neutral-700">
                {post.keyTakeaways.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <nav
              aria-label="Table of contents"
              className="mt-6 flex flex-wrap gap-2"
            >
              {post.sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="rounded-full border border-[#171717]/[0.08] bg-white px-3 py-1 text-xs font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
                >
                  {section.heading}
                </a>
              ))}
            </nav>

            <div className="mt-8 space-y-8">
              {post.sections.map((section) => (
                <section key={section.id} id={section.id}>
                  <h2 className="text-xl font-semibold tracking-tight text-neutral-900">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-4 text-[15px] leading-7 text-neutral-700">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-neutral-700">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {section.callout && (
                    <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                        {section.callout.title}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-700">
                        {section.callout.text}
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-2 border-t border-[#171717]/[0.06] pt-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              More from the Blog
            </h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="rounded-2xl border border-[#171717]/[0.08] bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <p className="text-xs text-neutral-500">
                    {related.category} · {related.readTime}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-neutral-900">
                    {related.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600">
                    {related.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
