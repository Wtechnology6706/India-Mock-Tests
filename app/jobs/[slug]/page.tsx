import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getJobUpdateBySlug, getPublishedJobUpdates } from "@/lib/job-updates-store";
import JobDetailClient from "./JobDetailClient";
import MegaMenu from "../../components/MegaMenu";
import Footer from "../../components/Footer";
import "../jobs.css";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobUpdateBySlug(slug);

  if (!job || !job.published) {
    return {
      title: "Exam Update Not Found | Sarkari Practice",
      description: "The requested examination notification could not be found.",
    };
  }

  const siteUrl = "https://sarkaripractice.com";
  const canonicalUrl = `${siteUrl}/jobs/${job.slug}`;
  const ogImage = job.imageUrl || `${siteUrl}/uploads/taxonomy/bpsc-tre-cover-1792847844078.png`;

  const seoTitle = `${job.title} [2026]: Apply Online, Dates, Eligibility & Vacancies`;
  const seoDesc = `${job.organization} ${job.postName} 2026: Total ${job.totalVacancies}. Check online form dates (${job.startDate} to ${job.lastDate}), qualification criteria, and download official notification.`;

  return {
    title: seoTitle,
    description: seoDesc,
    keywords: [
      job.title,
      `${job.organization} recruitment 2026`,
      `${job.postName} online form`,
      `${job.organization} eligibility criteria`,
      `${job.postName} vacancy 2026`,
      "sarkari job update",
      "sarkari result",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: seoTitle,
      description: seoDesc,
      url: canonicalUrl,
      siteName: "Sarkari Practice",
      type: "article",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: job.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDesc,
      images: [ogImage],
    },
  };
}

export default async function JobDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const job = await getJobUpdateBySlug(slug);

  if (!job || !job.published) {
    notFound();
  }

  // Google JobPosting Structured Data Schema
  const jobPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.eligibilitySummary,
    identifier: {
      "@type": "PropertyValue",
      name: job.organization,
      value: job.id,
    },
    datePosted: job.createdAt,
    validThrough: job.lastDate ? new Date().toISOString() : undefined,
    employmentType: "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: job.organization,
      sameAs: job.officialWebsiteUrl || "https://sarkaripractice.com",
      logo: job.imageUrl,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Patna",
        addressRegion: "Bihar",
        addressCountry: "IN",
      },
    },
    qualifications: job.eligibilitySummary,
    url: `https://sarkaripractice.com/jobs/${job.slug}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkaripractice.com" },
      { "@type": "ListItem", position: 2, name: "Latest Exam Updates", item: "https://sarkaripractice.com/jobs" },
      { "@type": "ListItem", position: 3, name: job.shortTitle || job.title, item: `https://sarkaripractice.com/jobs/${job.slug}` },
    ],
  };

  return (
    <main className="job-detail-root">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <MegaMenu />

      {/* Header Banner */}
      <header className="job-detail-header">
        <div className="job-detail-header-inner">
          {/* Breadcrumbs */}
          <nav style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12.5px", color: "#94a3b8", marginBottom: "14px", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "#94a3b8", textDecoration: "none" }}>
              Home
            </Link>
            <span>/</span>
            <Link href="/jobs" style={{ color: "#34d399", textDecoration: "none", fontWeight: 700 }}>
              Latest Exam Updates
            </Link>
            <span>/</span>
            <span style={{ color: "#cbd5e1" }}>{job.organization}</span>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "10px" }}>
            <span style={{ background: "rgba(16, 185, 129, 0.2)", color: "#34d399", border: "1px solid rgba(16, 185, 129, 0.4)", fontSize: "11px", fontWeight: 800, padding: "3px 10px", borderRadius: "999px" }}>
              {job.category}
            </span>
            <span style={{ background: "rgba(255, 255, 255, 0.15)", color: "#f1f5f9", fontSize: "11px", fontWeight: 700, padding: "3px 10px", borderRadius: "999px" }}>
              {job.status}
            </span>
            {job.badgeText && (
              <span style={{ background: "#f59e0b", color: "#000", fontSize: "11px", fontWeight: 800, padding: "3px 10px", borderRadius: "999px" }}>
                {job.badgeText}
              </span>
            )}
          </div>

          <h1 className="job-detail-title">{job.title}</h1>

          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap", fontSize: "13px", color: "#cbd5e1" }}>
            <span>🏛️ Authority: <strong style={{ color: "#ffffff" }}>{job.organization}</strong></span>
            <span>👥 Posts: <strong style={{ color: "#ffffff" }}>{job.totalVacancies}</strong></span>
            <span>👁️ {job.views.toLocaleString()} Aspirants Viewed</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="job-detail-container">
        <JobDetailClient job={job} />
      </div>

      <Footer />
    </main>
  );
}

