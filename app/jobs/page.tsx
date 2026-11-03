import type { Metadata } from "next";
import { getPublishedJobUpdates } from "@/lib/job-updates-store";
import JobUpdatesClient from "./JobUpdatesClient";
import MegaMenu from "../components/MegaMenu";
import Footer from "../components/Footer";
import "./jobs.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Latest Govt Job Updates & Exam Notifications [2026]: Apply Online, Dates & Eligibility",
  description:
    "Explore latest government exam updates for BPSC TRE 4.0, Bihar STET, CTET, Police SI, SSC, and State PSCs. Check form filling start/last dates, eligibility criteria, vacancy count, and direct apply links.",
  keywords: [
    "latest govt jobs 2026",
    "sarkari job update",
    "bihar teacher vacancy 2026",
    "bpsc recruitment 2026 online form",
    "bihar stet 2026 application form",
    "ctet july 2026 notification",
    "upcoming govt exams india",
    "sarkari result practice mock test",
    "bihar police si vacancy 2026",
  ],
  alternates: {
    canonical: "https://sarkaripractice.com/jobs",
  },
  openGraph: {
    title: "Latest Govt Job Updates & Exam Notifications [2026] | Sarkari Practice",
    description:
      "Explore latest government exam updates for BPSC TRE 4.0, Bihar STET, CTET, Police SI, SSC, and State PSCs with eligibility, dates & direct apply links.",
    url: "https://sarkaripractice.com/jobs",
    siteName: "Sarkari Practice",
    type: "website",
    images: [
      {
        url: "https://sarkaripractice.com/uploads/taxonomy/bpsc-tre-cover-1792847844078.png",
        width: 1200,
        height: 630,
        alt: "Latest Govt Exam Updates & Sarkari Jobs Tracker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Latest Govt Job Updates & Exam Notifications [2026] | Sarkari Practice",
    description: "Check form start/last dates, eligibility, vacancy numbers, and direct apply links for Bihar & Central exams.",
  },
};

export default async function JobsPage() {
  const jobs = await getPublishedJobUpdates();

  // Structured Data Schema for Google Jobs & Aggregators
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkaripractice.com" },
      { "@type": "ListItem", position: 2, name: "Latest Exam Updates", item: "https://sarkaripractice.com/jobs" },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Latest Government Examination & Recruitment Notifications 2026",
    description: "Live government job notifications, eligibility criteria, and online form deadlines.",
    numberOfItems: jobs.length,
    itemListElement: jobs.slice(0, 10).map((job, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "JobPosting",
        title: job.title,
        description: job.eligibilitySummary,
        datePosted: job.createdAt,
        validThrough: job.lastDate ? new Date().toISOString() : undefined,
        hiringOrganization: {
          "@type": "Organization",
          name: job.organization,
          sameAs: job.officialWebsiteUrl || "https://sarkaripractice.com",
        },
        jobLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressCountry: "IN",
          },
        },
        url: `https://sarkaripractice.com/jobs/${job.slug}`,
      },
    })),
  };

  const liveCount = jobs.filter((j) => j.status === "Apply Online" || j.status === "Closing Soon").length;
  const upcomingCount = jobs.filter((j) => j.status === "Upcoming").length;

  return (
    <main className="jobs-root">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      <MegaMenu />

      {/* Hero Header */}
      <section className="jobs-hero">
        <div className="jobs-hero-inner">
          <div className="jobs-kicker-row">
            <span className="jobs-kicker-badge">📢 SARKARI NOTIFICATION RADAR</span>
            <span className="jobs-kicker-tag">Real-Time Gazette & Board Tracking</span>
          </div>

          <h1 className="jobs-hero-title">
            Latest Government Exam Updates &amp; Job Notifications [2026]
          </h1>

          <p className="jobs-hero-desc">
            Never miss an exam deadline. Track active online application forms, last date alerts, eligibility rules, and syllabus-aligned CBT mock test series for BPSC, Bihar STET, CTET, Police, and Central recruitments.
          </p>

          <div className="jobs-stat-pills">
            <div className="jobs-stat-pill">
              <span>🟢 Live Applications:</span>
              <strong>{liveCount} Active Forms</strong>
            </div>
            <div className="jobs-stat-pill">
              <span>🟡 Upcoming Notifications:</span>
              <strong>{upcomingCount} Expected</strong>
            </div>
            <div className="jobs-stat-pill">
              <span>🎯 CBT Preparation:</span>
              <strong>100% Free Practice Mocks</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="jobs-container">
        <JobUpdatesClient initialJobs={jobs} />
      </div>

      <Footer />
    </main>
  );
}

