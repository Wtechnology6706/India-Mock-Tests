import type { Metadata } from "next";
import Link from "next/link";
import MegaMenu from "../../components/MegaMenu";
import Footer from "../../components/Footer";
import { fallbackExamDetails, resolveExamDetails } from "../../../lib/catalog";
import { syllabusTracks } from "../../../lib/syllabus";
import { listMockTests, listSubjectRequests } from "../../../lib/admin-content";
import { getCurrentUser } from "../../../lib/auth-store";
import ExamTrackExplorer from "./ExamTrackExplorer";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ paper?: string; track?: string; level?: string }>;
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const exam = resolveExamDetails(slug, resolvedSearchParams) || fallbackExamDetails[slug];

  if (!exam) {
    return {
      title: "Exam Track | Sarkari Practice",
      description: "Official syllabus-aligned CBT mock test series and previous year question papers.",
    };
  }

  const siteUrl = "https://sarkaripractice.com";
  const canonicalUrl = `${siteUrl}/exams/${slug}`;

  const paper = resolvedSearchParams.paper;
  const track = resolvedSearchParams.track || resolvedSearchParams.level;

  // Dynamic High-CTR Titles & Vernacular Keywords matching Google Search patterns (e.g. Testbook style)
  let seoTitle = `${exam.title} Mock Test 2026: Free Online CBT Practice Series | Sarkari Practice`;
  let seoDesc = exam.description;
  let seoKeywords = [
    `${exam.title} mock test`,
    `${exam.title} 2026 test series`,
    "free cbt mock test",
    "bilingual question papers",
    "rank analytics",
    "previous year papers",
  ];

  // Specific dynamic metadata for STET (Paper 1 vs Paper 2 vs General)
  if (slug === "bihar-stet-paper-2" || (slug.startsWith("bihar-stet") && paper === "2")) {
    seoTitle = "Bihar STET Paper 2 Mock Test 2026, उच्च माध्यमिक Test Series | Sarkari Practice";
    seoDesc =
      "The Bihar STET Paper 2 Full Mock Test 2026 is useful for candidates who have completed a significant portion of the Bihar STET syllabus. Free online CBT practice tests with instant AIR rank, bilingual solutions & AI Tutor.";
    seoKeywords = [
      "mock test of stet 2026",
      "bihar stet paper 2 mock test 2026",
      "bihar stet paper 2 test series",
      "उच्च माध्यमिक test series",
      "stet paper 2 online practice",
      "bihar stet 2026 cbt test",
      "stet qualifying marks for other state",
    ];
  } else if (slug === "bihar-stet-paper-1" || (slug.startsWith("bihar-stet") && paper === "1")) {
    seoTitle = "Bihar STET Paper 1 Mock Test 2026, माध्यमिक (Secondary) Test Series | Sarkari Practice";
    seoDesc =
      "Practice official syllabus Bihar STET 2026 Paper 1 mock tests. Free online CBT tests for Secondary Teacher (Classes 9-10) with instant AIR rank, bilingual questions & solutions.";
    seoKeywords = [
      "bihar stet paper 1 mock test 2026",
      "bihar stet paper 1 test series",
      "माध्यमिक test series",
      "bihar tet mock test",
      "stet qualifying marks for other state",
    ];
  } else if (slug === "bihar-stet") {
    seoTitle = "Bihar STET Mock Test 2026, Paper 1 & 2 माध्यमिक एवं उच्च माध्यमिक Test Series | Sarkari Practice";
    seoDesc =
      "Practice official syllabus Bihar STET (BTET) 2026 mock tests. Free online CBT tests for Paper 1 (Secondary 9-10) & Paper 2 (11-12) with instant AIR rank, bilingual questions & solutions.";
    seoKeywords = [
      "mock test of stet 2026",
      "bihar tet mock test",
      "bihar stet mock test",
      "btet online test series",
      "stet qualifying marks for other state",
      "bihar stet paper 1 mock test",
      "bihar stet paper 2 mock test",
      "bihar teacher eligibility test",
    ];
  } else if (slug === "bpsc-tre-4-class-6-8" || (slug.startsWith("bpsc-tre-4") && track?.includes("6-8"))) {
    seoTitle = "BPSC TRE 4.0 Class 6-8 Mock Test 2026, मध्य विद्यालय Test Series | Sarkari Practice";
    seoDesc =
      "Crack BPSC TRE 4.0 Middle School (Classes 6-8) with authentic 5-option CBT mock tests. Specialized series for Math, Science, Social Science & Languages with AIR rank.";
    seoKeywords = [
      "bpsc tre class 6-8 mock test",
      "bpsc middle school test series",
      "bihar upper primary teacher preparation tips",
      "bpsc assistant teacher preparation tips",
      "bpsc tre 4.0 mock test",
    ];
  } else if (slug === "bpsc-tre-4-primary" || (slug.startsWith("bpsc-tre-4") && track?.includes("1-5"))) {
    seoTitle = "BPSC TRE 4.0 Class 1-5 Mock Test 2026, प्राथमिक शिक्षक Test Series | Sarkari Practice";
    seoDesc =
      "Attempt authentic BPSC TRE 4.0 Class 1-5 Primary Teacher CBT mock tests. Full syllabus bilingual test series with instant score & negative marking.";
    seoKeywords = [
      "bpsc tre class 1-5 mock test",
      "bpsc primary teacher test series",
      "bihar primary teacher preparation tips",
      "bpsc tre 4.0 mock test",
    ];
  } else if (slug === "bpsc-tre-4") {
    seoTitle = "BPSC TRE 4.0 Mock Test 2026: बिहार शिक्षक भर्ती CBT Test Series & PYQ | Sarkari Practice";
    seoDesc =
      "Crack BPSC TRE 4.0 with authentic 5-option CBT mock tests. Specialized series for Primary (1-5), Upper Primary / Middle School (6-8), Secondary (9-10) and Higher Secondary (11-12) teachers.";
    seoKeywords = [
      "bpsc tre 4.0 mock test",
      "bihar upper primary teacher preparation tips",
      "bpsc assistant teacher preparation tips",
      "bpsc middle school test series",
      "bpsc tre class 6-8 mock test",
      "bpsc teacher recruitment exam 2026",
    ];
  } else if (slug === "ctet-paper-1" || (slug === "ctet" && paper === "1")) {
    seoTitle = "CTET Paper 1 Mock Test 2026, Primary Teacher (Class 1-5) Test Series | Sarkari Practice";
    seoDesc =
      "Master CTET July 2026 Paper 1 (Primary Classes 1-5) with bilingual full-length mock tests and CDP topic tests. Real exam interface, instant scoring, and detailed pedagogical explanations.";
  } else if (slug === "ctet-paper-2" || (slug === "ctet" && paper === "2")) {
    seoTitle = "CTET Paper 2 Mock Test 2026, Elementary Teacher (Class 6-8) Test Series | Sarkari Practice";
    seoDesc =
      "Attempt official pattern CTET July 2026 Paper 2 (Elementary Classes 6-8) CBT mock tests for Math & Science and Social Studies streams with AIR ranking and AI Doubt Tutor.";
  } else if (slug === "ctet") {
    seoTitle = "CTET July 2026 Mock Test Series, Paper 1 & 2 केंद्रीय शिक्षक पात्रता परीक्षा | Sarkari Practice";
    seoDesc =
      "Master CTET July 2026 with bilingual full-length mock tests and CDP topic tests. Real exam interface, instant scoring, and detailed pedagogical explanations.";
  } else if (slug === "btet") {
    seoTitle = "Bihar TET (BTET) Mock Test Series 2026, प्राथमिक एवं उच्च प्राथमिक Test Series | Sarkari Practice";
    seoDesc =
      "Attempt official syllabus-aligned Bihar TET (BTET) 2026 mock test papers. Free bilingual tests for Paper 1 (Classes 1-5) & Paper 2 (Classes 6-8) with instant score & rank.";
  }

  const ogImage = exam.imageUrl || `${siteUrl}/uploads/taxonomy/bpsc-tre-cover-1792847844078.png`;
  const currentDateIso = new Date().toISOString();

  return {
    title: seoTitle,
    description: seoDesc,
    keywords: seoKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: seoTitle,
      description: seoDesc,
      url: canonicalUrl,
      siteName: "Sarkari Practice",
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${exam.title} Mock Test Series`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDesc,
      images: [ogImage],
    },
    other: {
      "article:published_time": "2026-10-01T08:00:00Z",
      "article:modified_time": currentDateIso,
    },
  };
}

export default async function ExamPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const exam = resolveExamDetails(slug, resolvedSearchParams) || fallbackExamDetails[slug];

  // Base slug for cross-linking (e.g. "bihar-stet-paper-2" -> "bihar-stet")
  const baseSlug = slug.startsWith("bihar-stet")
    ? "bihar-stet"
    : slug.startsWith("bpsc-tre-4")
    ? "bpsc-tre-4"
    : slug.startsWith("ctet")
    ? "ctet"
    : slug;

  const tracks = syllabusTracks[baseSlug] ?? (baseSlug === "btet" ? syllabusTracks["bihar-stet"] : []);

  if (!exam) {
    return (
      <main className="simple-page">
        <MegaMenu />
        <div style={{ maxWidth: "800px", margin: "80px auto", textAlign: "center", padding: "0 20px" }}>
          <h2>Exam series not found</h2>
          <p style={{ color: "#6e827b", margin: "16px 0 24px" }}>
            The requested examination track is not available in our catalog.
          </p>
          <Link className="dark-button" href="/exams">
            ← Return to Exam Directory
          </Link>
        </div>
      </main>
    );
  }

  // Load published tests, demands, and user
  const [currentUser, initialTests, initialRequests] = await Promise.all([
    getCurrentUser(),
    listMockTests({ examSlug: baseSlug, status: "Published" }),
    listSubjectRequests(baseSlug),
  ]);

  const totalPublishedCount = initialTests.filter((t) => t.status === "Published").length;
  const totalSubjectsCount = tracks.reduce((acc, t) => acc + t.subjects.length, 0);
  const firstTestSlug = initialTests[0]?.slug || exam.series[0]?.slug || `${baseSlug}-full-mock-1`;

  const canonicalUrl = `https://sarkaripractice.com/exams/${slug}`;

  // 1. Structured Data Schemas: BreadcrumbList for Rich Snippets
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkaripractice.com" },
      { "@type": "ListItem", position: 2, name: "Exams Directory", item: "https://sarkaripractice.com/exams" },
      { "@type": "ListItem", position: 3, name: exam.title, item: canonicalUrl },
      { "@type": "ListItem", position: 4, name: "Test Series", item: `${canonicalUrl}#practice-tests-section` },
    ],
  };

  // 2. Structured Data Schemas: ItemList (Generates Google Sitelinks Underneath the Snippet)
  const sitelinksJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${exam.title} Mock Test Series Quick Access`,
    description: `Direct access to ${exam.title} free online mock tests, previous year papers, and syllabus.`,
    numberOfItems: 4,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "India's Structured Online Test Series",
        description: `Free Online Test Series & CBT Mock Tests for ${exam.title} with AIR rank analytics.`,
        url: `${canonicalUrl}#practice-tests-section`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Previous Year Question Papers (PYQ)",
        description: `Download official ${exam.title} question papers and attempt tests in CBT format.`,
        url: `https://sarkaripractice.com/pyq?exam=${baseSlug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Attempt Free Live Tests & Quizzes",
        description: `Attempt free live CBT mock tests with instant scoring and AI Doubt Tutor.`,
        url: `https://sarkaripractice.com/tests/${firstTestSlug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Syllabus, Cutoff & Exam Pattern",
        description: `Detailed ${exam.title} marking scheme, qualifying marks, and step-by-step preparation tips.`,
        url: `${canonicalUrl}#faq-section`,
      },
    ],
  };

  // 3. LearningResource / Quiz Schema (For Educational Rich Snippets & Freshness)
  const learningResourceJsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: `${exam.title} Mock Test 2026, ${exam.meta} Test Series`,
    description: exam.description,
    learningResourceType: "Exam Practice Test Series",
    educationalLevel: exam.meta,
    isAccessibleForFree: true,
    inLanguage: ["hi-IN", "en-IN"],
    datePublished: "2026-10-01T08:00:00Z",
    dateModified: new Date().toISOString(),
    provider: {
      "@type": "EducationalOrganization",
      name: "Sarkari Practice",
      url: "https://sarkaripractice.com",
    },
  };

  // 4. FAQ Schema for Rich Answer Cards in Search
  const faqItems = [
    {
      q: `How can I practice ${exam.title} mock tests for free on Sarkari Practice?`,
      a: `You can attempt free full-length CBT mock tests and chapter quizzes directly from your browser. Simply click 'Start Practice Tests' on any test card marked 'Free' to launch the authentic exam simulation with real-time timers and instant scoring.`,
    },
    {
      q: `Are the questions bilingual in Hindi and English?`,
      a: `Yes, all test questions, options, and comprehensive step-by-step explanations are provided in both Hindi and English. Aspirants can seamlessly toggle language at any moment during the live test.`,
    },
    {
      q: `Is there negative marking in ${exam.title}?`,
      a: slug.includes("tre")
        ? `Yes, BPSC TRE examinations strictly enforce negative marking (-0.25 marks per incorrect answer) with the official 5-option format.`
        : `No, Bihar STET, BTET, and CTET do not have negative marking. Candidates receive +1 for correct answers and 0 for unattempted or incorrect answers.`,
    },
    {
      q: `Are other state candidates eligible for Bihar teacher exams (STET / BPSC TRE)?`,
      a: `Yes, candidates from all Indian states are eligible to apply. Other state candidates compete under the Unreserved (General) category. For Bihar STET, the qualifying mark is 50% (75/150 marks). For CTET Paper 2 in Upper Primary recruitment, candidates need 90/150 marks.`,
    },
    {
      q: `What is the syllabus covered in ${exam.title} mock series?`,
      a: `The series is 100% aligned with the official 2026 curriculum, covering Part I Language Qualifier, Part II General Studies & Mental Ability, and Part III Subject Specialization.`,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <main className="detail-page modern-exam-page">
      {/* Search Engine Rich Snippet Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sitelinksJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(learningResourceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <MegaMenu />

      {/* Breadcrumbs Navigation with Structured Itemprops */}
      <div className="exam-breadcrumb-container">
        <nav className="exam-breadcrumbs" aria-label="Breadcrumb">
          <Link href={currentUser && currentUser.role !== "admin" ? "/dashboard" : "/"}>
            {currentUser && currentUser.role !== "admin" ? "Dashboard" : "Home"}
          </Link>
          <span className="breadcrumb-separator">/</span>
          <Link href="/exams">Exams Directory</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{exam.title}</span>
        </nav>
      </div>

      {/* Semantic Sitelinks Navigation Bar (Enables Google 4-Link Sitelinks Snippet) */}
      <nav
        className="exam-sitelinks-bar"
        aria-label="Quick Exam Navigation"
        style={{
          background: "#0f172a",
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          padding: "10px 20px",
          overflowX: "auto",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ fontSize: "11px", fontWeight: 800, color: "#34d399", letterSpacing: "0.5px" }}>
            ⚡ QUICK SITELINKS:
          </span>
          <a
            href="#practice-tests-section"
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              color: "#f1f5f9",
              padding: "5px 12px",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: 600,
              textDecoration: "none",
              border: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          >
            🎯 Free Online Mock Tests
          </a>
          <Link
            href={`/pyq?exam=${baseSlug}`}
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              color: "#f1f5f9",
              padding: "5px 12px",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: 600,
              textDecoration: "none",
              border: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          >
            📄 Previous Year Papers (PYQ)
          </Link>
          <a
            href="#syllabus-section"
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              color: "#f1f5f9",
              padding: "5px 12px",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: 600,
              textDecoration: "none",
              border: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          >
            📊 Syllabus &amp; Class Tracks
          </a>
          <a
            href="#faq-section"
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              color: "#f1f5f9",
              padding: "5px 12px",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: 600,
              textDecoration: "none",
              border: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          >
            ❓ Cutoff &amp; Exam Pattern
          </a>
          <Link
            href="/jobs"
            style={{
              background: "rgba(245, 158, 11, 0.2)",
              color: "#fde68a",
              padding: "5px 12px",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: 700,
              textDecoration: "none",
              border: "1px solid rgba(245, 158, 11, 0.4)",
            }}
          >
            📢 Latest Exam Updates
          </Link>
        </div>
      </nav>

      {/* Modern Hero Section */}
      <section className={`modern-exam-hero ${exam.tone}`}>
        <div className="exam-hero-content">
          <div className="exam-hero-badge-row">
            <span className="hero-exam-badge">{exam.badge || "Official Track"}</span>
            <span className="hero-syllabus-pill">✓ 2026 Official Syllabus Mapped</span>
            <span className="hero-cbt-pill">💻 CBT Mock Engine</span>
            {/* Freshness Badge for Google "1 day ago" Snippets */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                background: "rgba(16, 185, 129, 0.2)",
                color: "#34d399",
                border: "1px solid rgba(16, 185, 129, 0.4)",
                padding: "2px 8px",
                borderRadius: "999px",
                fontSize: "11px",
                fontWeight: 700,
              }}
            >
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#34d399", display: "inline-block" }} />
              Updated 2026
            </span>
          </div>

          <h1 className="modern-exam-title">
            {exam.title}
            <span className="exam-subtitle-serif"> {exam.meta}</span>
          </h1>

          <p className="modern-exam-lede">{exam.description}</p>

          {/* Key Exam Metrics Quick Bar */}
          <div className="exam-specs-grid">
            <div className="spec-item">
              <span className="spec-icon">⏱️</span>
              <div>
                <span className="spec-label">Duration</span>
                <strong className="spec-val">{exam.duration || "150 min"}</strong>
              </div>
            </div>

            <div className="spec-item">
              <span className="spec-icon">📝</span>
              <div>
                <span className="spec-label">Questions</span>
                <strong className="spec-val">{exam.questionCount || 150} Questions</strong>
              </div>
            </div>

            <div className="spec-item">
              <span className="spec-icon">🎯</span>
              <div>
                <span className="spec-label">Marking Scheme</span>
                <strong className="spec-val">
                  {exam.correctMarks} Correct / {exam.wrongMarks}
                </strong>
              </div>
            </div>

            <div className="spec-item">
              <span className="spec-icon">🎛️</span>
              <div>
                <span className="spec-label">Format</span>
                <strong className="spec-val">{exam.optionCount || 4} Options CBT</strong>
              </div>
            </div>
          </div>

          <div className="modern-hero-actions">
            <a className="hero-primary-btn" href="#practice-tests-section">
              <span>Start Practice Tests ({totalPublishedCount} Live)</span>
              <span className="btn-arrow">⚡</span>
            </a>
            <a className="hero-secondary-btn" href="#syllabus-section">
              <span>Explore Syllabus &amp; Tracks</span>
              <span>📖</span>
            </a>
          </div>
        </div>

        <div className="exam-hero-graphic" aria-hidden="true">
          <div className="graphic-symbol-circle">
            <span>{exam.symbol || "✦"}</span>
          </div>
          <div className="graphic-stats-card">
            <div className="graphic-stat">
              <strong style={{ color: "#1b784e" }}>{totalPublishedCount}</strong>
              <small>Live Mocks</small>
            </div>
            <div className="graphic-divider" />
            <div className="graphic-stat">
              <strong>{tracks.length}</strong>
              <small>Class Tracks</small>
            </div>
            <div className="graphic-divider" />
            <div className="graphic-stat">
              <strong>{totalSubjectsCount}</strong>
              <small>Subject Groups</small>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Workspace: Practice Tests first, Syllabus on Demand */}
      <section className="detail-content modern-exam-content" id="practice-tests-section">
        <div className="detail-main">
          {/* Interactive Exam Track Explorer handling both Live Tests and Collapsible/Modal Syllabus */}
          <ExamTrackExplorer
            tracks={tracks}
            initialTests={initialTests}
            initialRequests={initialRequests}
            currentUser={currentUser}
            examSlug={baseSlug}
            examTitle={exam.title}
            examTone={exam.tone}
            examMeta={exam.meta}
          />
        </div>
      </section>

      {/* Exam Pattern & Marking Guidelines */}
      <section className="exam-pattern-section" id="exam-pattern-section">
        <div className="pattern-container">
          <div className="pattern-header">
            <span className="section-kicker">EXAMINATION ARCHITECTURE</span>
            <h3>Official Exam Pattern &amp; Marking Scheme</h3>
            <p>Standardized structure aligned with the latest recruitment commission notifications.</p>
          </div>

          <div className="pattern-grid">
            <div className="pattern-card">
              <div className="pattern-card-icon">📖</div>
              <h4>Part I: Language Qualifier</h4>
              <p>English and choice of Hindi / Urdu / Bangla. Qualifying in nature with minimum required benchmark.</p>
              <div className="pattern-meta-chip">30 Questions · 30 Marks</div>
            </div>

            <div className="pattern-card">
              <div className="pattern-card-icon">🧠</div>
              <h4>Part II: General Studies</h4>
              <p>Elementary Math, Mental Ability, General Science, Current Affairs, Indian National Movement &amp; Geography.</p>
              <div className="pattern-meta-chip">40 Questions · 40 Marks</div>
            </div>

            <div className="pattern-card">
              <div className="pattern-card-icon">🎯</div>
              <h4>Part III: Concerned Subject</h4>
              <p>Specialized domain subject chosen as per candidate&apos;s graduation / post-graduation specialization.</p>
              <div className="pattern-meta-chip">80 Questions · 80 Marks</div>
            </div>

            <div className="pattern-card highlight-card">
              <div className="pattern-card-icon">⏱️</div>
              <h4>Total Test Duration &amp; Rules</h4>
              <p>Single composite paper of 150 minutes without sectional time limits. Negative marking as per official norms.</p>
              <div className="pattern-meta-chip highlight">150 Min · 150 Total Marks</div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Converting FAQ Section for SEO Rich Snippets */}
      <section className="exam-pattern-section" id="faq-section" style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0" }}>
        <div className="pattern-container" style={{ maxWidth: "900px" }}>
          <div className="pattern-header" style={{ textAlign: "center", marginBottom: "32px" }}>
            <span className="section-kicker" style={{ color: "#0f766e" }}>COMMONLY ASKED QUESTIONS</span>
            <h3 style={{ fontSize: "24px", color: "#0f172a" }}>Frequently Asked Questions ({exam.title})</h3>
            <p style={{ color: "#64748b" }}>Everything you need to know about qualifying marks, exam pattern, and test series access.</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {faqItems.map((faq, idx) => (
              <details
                key={idx}
                style={{
                  background: "#ffffff",
                  border: "1px solid #cbd5e1",
                  borderRadius: "10px",
                  padding: "16px 20px",
                  cursor: "pointer",
                }}
              >
                <summary style={{ fontSize: "16px", fontWeight: 700, color: "#1e293b", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span>{faq.q}</span>
                  <span style={{ fontSize: "18px", color: "#0f766e" }}>+</span>
                </summary>
                <p style={{ marginTop: "12px", color: "#475569", lineHeight: 1.7, fontSize: "14.5px" }}>
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          <div style={{ marginTop: "36px", textAlign: "center" }}>
            <Link
              href="/blog/bihar-stet-2026-eligibility-exam-pattern-qualifying-marks"
              style={{
                color: "#0f766e",
                fontWeight: 700,
                fontSize: "14px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <span>Read detailed eligibility, qualifying marks &amp; other state rules guide ↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
