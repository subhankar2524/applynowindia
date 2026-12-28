import type { MetadataRoute } from "next";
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

  return [...staticRoutes, ...jobRoutes];
}
