import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/app/blog/data";
import { JOB_POSTINGS } from "@/app/explore/data";
import { SITE_URL, getJobUrl, parseIsoDate } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/explore`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.85,
    },
  ];

  const jobRoutes: MetadataRoute.Sitemap = JOB_POSTINGS.map((job) => {
    const parsedDate = parseIsoDate(job.postedAt);
    return {
      url: getJobUrl(job),
      lastModified: parsedDate ? new Date(parsedDate) : now,
      changeFrequency: job.postType === "apply" ? "daily" : "weekly",
      priority: job.postType === "apply" ? 0.9 : 0.8,
    };
  });

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => {
    const parsedDate = parseIsoDate(post.publishedAt);
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: parsedDate ? new Date(parsedDate) : now,
      changeFrequency: "weekly",
      priority: 0.75,
    };
  });

  return [...staticRoutes, ...jobRoutes, ...blogRoutes];
}
