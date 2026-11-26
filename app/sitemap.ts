import { MetadataRoute } from "next";
import { fallbackExamDetails } from "../lib/catalog";
import { mockTests } from "../lib/syllabus";
import { getPublishedBlogs } from "../lib/blog-store";
import { getPublishedJobUpdates } from "../lib/job-updates-store";
import { generateStaticParams as getTrackParams } from "./tracks/[exam]/[level]/page";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sarkaripractice.com";

  const staticPages = [
    "",
    "/jobs",
    "/exams",
    "/pyq",
    "/blog",
    "/plans",
    "/pricing",
    "/tutorials",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/refund",
    "/shipping",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === "" || route === "/jobs" || route === "/exams" || route === "/pyq" || route === "/blog" ? "daily" : "weekly") as "daily" | "weekly",
    priority: route === "" || route === "/jobs" ? 1.0 : route === "/exams" || route === "/pyq" || route === "/blog" ? 0.9 : 0.8,
  }));

  // All canonical exams and paper-specific sub-exams (e.g. bihar-stet-paper-2, bpsc-tre-4-class-6-8)
  const examPages = Object.keys(fallbackExamDetails).map((slug) => ({
    url: `${baseUrl}/exams/${slug}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: slug.includes("paper") || slug.includes("class") ? 0.98 : 0.95,
  }));

  // Track pages (e.g. /tracks/bihar-stet/paper-2)
  const trackPages = getTrackParams().map((t) => ({
    url: `${baseUrl}/tracks/${t.exam}/${t.level}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // Individual test start pages (e.g. /tests/bihar-stet-paper-1)
  const testPages = mockTests.map((test) => ({
    url: `${baseUrl}/tests/${test.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  let blogPages: MetadataRoute.Sitemap = [];
  try {
    const blogs = await getPublishedBlogs();
    blogPages = blogs.map((b) => ({
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified: new Date(b.updatedAt || b.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));
  } catch {}

  let jobPages: MetadataRoute.Sitemap = [];
  try {
    const jobs = await getPublishedJobUpdates();
    jobPages = jobs.map((j) => ({
      url: `${baseUrl}/jobs/${j.slug}`,
      lastModified: new Date(j.updatedAt || j.createdAt),
      changeFrequency: "daily" as const,
      priority: 0.95,
    }));
  } catch {}

  return [...staticPages, ...examPages, ...trackPages, ...testPages, ...blogPages, ...jobPages];
}
