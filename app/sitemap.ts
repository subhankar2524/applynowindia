import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/app/blog/data";
import { JOB_POSTINGS } from "@/app/explore/data";
import {
  CATEGORY_PAGES,
  getCategoryUrl,
  getJobsForCategory,
  getLatestDateForJobs,
} from "@/lib/categories";
import { SITE_URL, getJobUrl, parseIsoDate } from "@/lib/seo";

function getLatestDateFromIsoList(dateStrings: string[]): Date | undefined {
  let latestTime = 0;
  for (const dateStr of dateStrings) {
    const iso = parseIsoDate(dateStr);
    if (!iso) continue;
    const timestamp = new Date(iso).getTime();
    if (timestamp > latestTime) {
      latestTime = timestamp;
    }
  }
  return latestTime > 0 ? new Date(latestTime) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latestJobDate =
    getLatestDateForJobs(JOB_POSTINGS) ?? new Date();
  const latestBlogDate =
    getLatestDateFromIsoList(BLOG_POSTS.map((post) => post.publishedAt)) ??
    latestJobDate;
  const siteLastModified =
    latestBlogDate > latestJobDate ? latestBlogDate : latestJobDate;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: siteLastModified,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/explore`,
      lastModified: latestJobDate,
      changeFrequency: "hourly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/category`,
      lastModified: latestJobDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: latestBlogDate,
      changeFrequency: "daily",
      priority: 0.85,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORY_PAGES.map(
    (category) => {
      const jobs = getJobsForCategory(category);
      const lastModified = getLatestDateForJobs(jobs) ?? latestJobDate;
      return {
        url: getCategoryUrl(category.slug),
        lastModified,
        changeFrequency: category.kind === "type" ? "daily" : "weekly",
        priority: category.kind === "type" ? 0.9 : 0.85,
      };
    }
  );

  const jobRoutes: MetadataRoute.Sitemap = JOB_POSTINGS.map((job) => {
    const parsedDate = parseIsoDate(job.postedAt);
    return {
      url: getJobUrl(job),
      lastModified: parsedDate ? new Date(parsedDate) : latestJobDate,
      changeFrequency: job.postType === "apply" ? "daily" : "weekly",
      priority: job.postType === "apply" ? 0.9 : 0.8,
    };
  });

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => {
    const parsedDate = parseIsoDate(post.publishedAt);
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: parsedDate ? new Date(parsedDate) : latestBlogDate,
      changeFrequency: "weekly",
      priority: 0.75,
    };
  });

  return [...staticRoutes, ...categoryRoutes, ...jobRoutes, ...blogRoutes];
}
