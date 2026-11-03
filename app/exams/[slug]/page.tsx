import type { Metadata } from "next";
import Link from "next/link";
import MegaMenu from "../../components/MegaMenu";
import Footer from "../../components/Footer";
import { fallbackExamDetails } from "../../../lib/catalog";
import { syllabusTracks } from "../../../lib/syllabus";
import { listMockTests, listSubjectRequests } from "../../../lib/admin-content";
import { getCurrentUser } from "../../../lib/auth-store";
import ExamTrackExplorer from "./ExamTrackExplorer";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const exam = fallbackExamDetails[slug];

  if (!exam) {
    return {
      title: "Exam Track | Sarkari Practice",
      description: "Official syllabus-aligned CBT mock test series and previous year question papers.",
    };
  }

  const siteUrl = "https://sarkaripractice.com";
  const canonicalUrl = `${siteUrl}/exams/${slug}`;

  // High-CTR titles, intent-driven meta descriptions tailored to Search Console queries
  let seoTitle = `${exam.title} Mock Test 2026: Free Online CBT Practice Series`;
  let seoDesc = exam.description;
  let seoKeywords = [
    `${exam.title} mock test`,
    `${exam.title} 2026 test series`,
    "free cbt mock test",
    "bilingual question papers",
    "rank analytics",
    "previous year papers",
  ];

  if (slug === "bihar-stet") {
    seoTitle = "Bihar STET & TET Mock Test 2026: Free Paper 1 & 2 CBT Series | Online Practice";
    seoDesc = "Practice official syllabus Bihar STET (BTET) 2026 mock tests. Free online CBT tests for Paper 1 (Secondary 9-10) & Paper 2 (11-12) with instant AIR rank, bilingual questions & solutions.";
    seoKeywords = [
      "bihar tet mock test",
      "bihar stet mock test",
      "btet online test series",
      "stet qualifying marks for other state",
      "bihar stet paper 1 mock test",
      "bihar stet paper 2 mock test",
      "bihar teacher eligibility test",
    ];
  } else if (slug === "btet") {
    seoTitle = "Bihar TET (BTET) Mock Test Series 2026: Free Online Exam CBT Practice";
    seoDesc = "Attempt official syllabus-aligned Bihar TET (BTET) 2026 mock test papers. Free bilingual tests for Paper 1 (Classes 1-5) & Paper 2 (Classes 6-8) with instant score & rank.";
    seoKeywords = [
      "bihar tet mock test",
      "btet 2026 mock test",
      "bihar teacher eligibility test series",
      "bihar tet paper 1 primary",
      "bihar tet paper 2 upper primary",
      "bihar tet online test series free",
    ];
  } else if (slug === "bpsc-tre-4") {
    seoTitle = "BPSC TRE 4.0 Mock Test 2026: Primary, Upper Primary (6-8), Secondary & PGT Practice";
    seoDesc = "Crack BPSC TRE 4.0 with authentic 5-option CBT mock tests. Specialized series for Primary (1-5), Upper Primary / Middle School (6-8), Secondary (9-10) and Higher Secondary (11-12) teachers.";
    seoKeywords = [
      "bpsc tre 4.0 mock test",
      "bihar upper primary teacher preparation tips",
      "bpsc assistant teacher preparation tips",
      "bpsc middle school test series",
      "bpsc tre class 6-8 mock test",
      "bpsc teacher recruitment exam 2026",
    ];
  } else if (slug === "ctet") {
    seoTitle = "CTET July 2026 Mock Test Series: Free Paper 1 & Paper 2 Online CBT Practice";
    seoDesc = "Master CTET July 2026 with bilingual full-length mock tests and CDP topic tests. Real exam interface, instant scoring, and detailed pedagogical explanations.";
    seoKeywords = [
      "ctet mock test 2026",
      "ctet paper 1 mock test",
      "ctet paper 2 elementary test series",
      "ctet cdp pedagogy practice questions",
      "central teacher eligibility test free online",
    ];
  }

  const ogImage = exam.imageUrl || `${siteUrl}/uploads/taxonomy/bpsc-tre-cover-1792847844078.png`;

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
  };
}

export default async function ExamPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exam = fallbackExamDetails[slug];
  const tracks = syllabusTracks[slug] ?? (slug === "btet" ? syllabusTracks["bihar-stet"] : []);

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
    listMockTests({ examSlug: slug, status: "Published" }),
    listSubjectRequests(slug),
  ]);

  const totalPublishedCount = initialTests.filter((t) => t.status === "Published").length;
  const totalSubjectsCount = tracks.reduce((acc, t) => acc + t.subjects.length, 0);

  // Structured Data Schemas for Google Rich Snippets
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkaripractice.com" },
      { "@type": "ListItem", position: 2, name: "Exams Directory", item: "https://sarkaripractice.com/exams" },
      { "@type": "ListItem", position: 3, name: exam.title, item: `https://sarkaripractice.com/exams/${slug}` },
    ],
  };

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <MegaMenu />

      {/* Breadcrumbs */}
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

      {/* Modern Hero Section */}
      <section className={`modern-exam-hero ${exam.tone}`}>
        <div className="exam-hero-content">
          <div className="exam-hero-badge-row">
            <span className="hero-exam-badge">{exam.badge || "Official Track"}</span>
            <span className="hero-syllabus-pill">✓ 2026 Official Syllabus Mapped</span>
            <span className="hero-cbt-pill">💻 CBT Mock Engine</span>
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
              <span>Explore Syllabus & Tracks</span>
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
            examSlug={slug}
            examTitle={exam.title}
            examTone={exam.tone}
            examMeta={exam.meta}
          />
        </div>
      </section>

      {/* Exam Pattern & Marking Guidelines */}
      <section className="exam-pattern-section">
        <div className="pattern-container">
          <div className="pattern-header">
            <span className="section-kicker">EXAMINATION ARCHITECTURE</span>
            <h3>Official Exam Pattern & Marking Scheme</h3>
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
              <p>Elementary Math, Mental Ability, General Science, Current Affairs, Indian National Movement & Geography.</p>
              <div className="pattern-meta-chip">40 Questions · 40 Marks</div>
            </div>

            <div className="pattern-card">
              <div className="pattern-card-icon">🎯</div>
              <h4>Part III: Concerned Subject</h4>
              <p>Specialized domain subject chosen as per candidate's graduation / post-graduation specialization.</p>
              <div className="pattern-meta-chip">80 Questions · 80 Marks</div>
            </div>

            <div className="pattern-card highlight-card">
              <div className="pattern-card-icon">⏱️</div>
              <h4>Total Test Duration & Rules</h4>
              <p>Single composite paper of 150 minutes without sectional time limits. Negative marking as per official norms.</p>
              <div className="pattern-meta-chip highlight">150 Min · 150 Total Marks</div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Converting FAQ Section for SEO Rich Snippets */}
      <section className="exam-pattern-section" style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0" }}>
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
              <span>Read detailed eligibility, qualifying marks & other state rules guide ↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
