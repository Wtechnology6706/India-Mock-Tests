import type { Metadata } from "next";
import Link from "next/link";
import MegaMenu from "../../../components/MegaMenu";
import EarlyAccessNotifyForm from "../../../components/EarlyAccessNotifyForm";

interface TrackPageProps {
  params: Promise<{ exam: string; level: string }>;
}

export function generateStaticParams() {
  return [
    { exam: "bpsc-tre-4", level: "primary-1-5" },
    { exam: "bpsc-tre-4", level: "middle-6-8" },
    { exam: "bpsc-tre-4", level: "secondary-9-10" },
    { exam: "bpsc-tre-4", level: "higher-secondary-11-12" },
    { exam: "bihar-stet", level: "paper-1-primary" },
    { exam: "bihar-stet", level: "paper-1-middle" },
    { exam: "bihar-stet", level: "paper-1" },
    { exam: "bihar-stet", level: "paper-2" },
    { exam: "btet", level: "paper-1" },
    { exam: "btet", level: "paper-2" },
    { exam: "btet", level: "paper-3" },
    { exam: "btet", level: "paper-4" },
    { exam: "ctet", level: "paper-1" },
    { exam: "ctet", level: "paper-2" },
    { exam: "ctet", level: "secondary-prep" },
    { exam: "ctet", level: "senior-prep" },
  ];
}

const examLabels: Record<string, { title: string; tone: string }> = {
  "bpsc-tre-4": { title: "BPSC TRE 4.0", tone: "saffron" },
  "bihar-stet": { title: "Bihar STET", tone: "blue" },
  btet: { title: "BTET (Bihar Teacher Eligibility)", tone: "peach" },
  ctet: { title: "CTET (Central Board)", tone: "mint" },
};

const levelLabels: Record<string, { name: string; audience: string; hindiKicker: string }> = {
  "primary-1-5": { name: "Class 1–5 (Primary Level)", audience: "Primary Teacher Recruitment", hindiKicker: "प्राथमिक शिक्षक" },
  "middle-6-8": { name: "Class 6–8 (Middle School)", audience: "Upper Primary / Graduate Teacher", hindiKicker: "मध्य विद्यालय" },
  "secondary-9-10": { name: "Class 9–10 (Secondary TGT)", audience: "Secondary School Teacher", hindiKicker: "माध्यमिक" },
  "higher-secondary-11-12": { name: "Class 11–12 (Higher Secondary PGT)", audience: "Post Graduate Teacher", hindiKicker: "उच्च माध्यमिक" },
  "paper-1-primary": { name: "Class 1–5 (Paper I Foundation)", audience: "Primary Eligibility", hindiKicker: "प्राथमिक स्तर" },
  "paper-1-middle": { name: "Class 6–8 (Paper I Upper Primary)", audience: "Middle Eligibility", hindiKicker: "उच्च प्राथमिक स्तर" },
  "paper-1": { name: "Paper 1 (Secondary 9-10)", audience: "Secondary Teacher Eligibility", hindiKicker: "माध्यमिक" },
  "paper-2": { name: "Paper 2 (Senior Secondary 11-12)", audience: "Senior Secondary Eligibility", hindiKicker: "उच्च माध्यमिक" },
  "paper-3": { name: "Class 9–10 (Secondary Paper)", audience: "Secondary Teacher Track", hindiKicker: "माध्यमिक" },
  "paper-4": { name: "Class 11–12 (Senior Secondary Paper)", audience: "Higher Secondary Track", hindiKicker: "उच्च माध्यमिक" },
  "secondary-prep": { name: "Class 9–10 (Secondary Practice)", audience: "Secondary Preparation", hindiKicker: "माध्यमिक" },
  "senior-prep": { name: "Class 11–12 (Senior Practice)", audience: "Senior Secondary Preparation", hindiKicker: "उच्च माध्यमिक" },
};

export async function generateMetadata({ params }: TrackPageProps): Promise<Metadata> {
  const { exam, level } = await params;
  const examInfo = examLabels[exam] || { title: exam.toUpperCase(), tone: "saffron" };
  const levelInfo = levelLabels[level] || {
    name: level.replace(/-/g, " ").toUpperCase(),
    audience: "Target Exam Track",
    hindiKicker: "शिक्षक भर्ती",
  };

  const siteUrl = "https://sarkaripractice.com";
  const canonicalUrl = `${siteUrl}/tracks/${exam}/${level}`;

  // Match the user's high-CTR SERP requirement:
  // e.g. "Bihar STET Paper 2 Mock Test 2026, उच्च माध्यमिक Test Series"
  let seoTitle = `${examInfo.title} ${levelInfo.name} Mock Test 2026, ${levelInfo.hindiKicker} Test Series | Sarkari Practice`;
  if (exam === "bihar-stet" && level === "paper-2") {
    seoTitle = "Bihar STET Paper 2 Mock Test 2026, उच्च माध्यमिक Test Series | Sarkari Practice";
  } else if (exam === "bihar-stet" && level === "paper-1") {
    seoTitle = "Bihar STET Paper 1 Mock Test 2026, माध्यमिक (Secondary) Test Series | Sarkari Practice";
  } else if (exam === "bpsc-tre-4" && level === "middle-6-8") {
    seoTitle = "BPSC TRE 4.0 Class 6-8 Mock Test 2026, मध्य विद्यालय Test Series | Sarkari Practice";
  } else if (exam === "bpsc-tre-4" && level === "primary-1-5") {
    seoTitle = "BPSC TRE 4.0 Class 1-5 Mock Test 2026, प्राथमिक शिक्षक Test Series | Sarkari Practice";
  }

  const seoDesc = `The ${examInfo.title} ${levelInfo.name} Full Mock Test 2026 is useful for candidates preparing for ${levelInfo.audience}. Attempt free online CBT tests with instant AIR rank, bilingual solutions & AI Tutor.`;

  return {
    title: seoTitle,
    description: seoDesc,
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
    },
    other: {
      "article:published_time": "2026-10-01T08:00:00Z",
      "article:modified_time": new Date().toISOString(),
    },
  };
}

export default async function TrackPage({ params }: TrackPageProps) {
  const { exam, level } = await params;
  const examInfo = examLabels[exam] || { title: exam.toUpperCase(), tone: "saffron" };
  const levelInfo = levelLabels[level] || {
    name: level.replace(/-/g, " ").toUpperCase(),
    audience: "Target Exam Track",
    hindiKicker: "शिक्षक भर्ती",
  };

  const canonicalUrl = `https://sarkaripractice.com/tracks/${exam}/${level}`;

  // Structured Data: Breadcrumbs
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkaripractice.com" },
      { "@type": "ListItem", position: 2, name: "Exams", item: "https://sarkaripractice.com/exams" },
      { "@type": "ListItem", position: 3, name: examInfo.title, item: `https://sarkaripractice.com/exams/${exam}` },
      { "@type": "ListItem", position: 4, name: levelInfo.name, item: canonicalUrl },
    ],
  };

  // Structured Data: ItemList for Google Sitelinks
  const sitelinksJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${examInfo.title} ${levelInfo.name} Quick Navigation`,
    description: `Direct access to ${examInfo.title} mock tests, previous year papers, and syllabus.`,
    numberOfItems: 4,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "India's Structured Online Test Series",
        description: `Free Online Test Series & CBT Mock Tests for ${examInfo.title} with AIR rank analytics.`,
        url: `https://sarkaripractice.com/exams/${exam}#practice-tests-section`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Previous Year Question Papers (PYQ)",
        description: `Download official ${examInfo.title} question papers and attempt tests in CBT format.`,
        url: `https://sarkaripractice.com/pyq?exam=${exam}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Attempt Free Live Tests & Quizzes",
        description: `Attempt free live CBT mock tests with instant scoring and AI Doubt Tutor.`,
        url: `https://sarkaripractice.com/exams/${exam}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Syllabus, Cutoff & Exam Pattern",
        description: `Detailed ${examInfo.title} marking scheme, qualifying marks, and step-by-step preparation tips.`,
        url: `https://sarkaripractice.com/exams/${exam}#faq-section`,
      },
    ],
  };

  return (
    <main className="development-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sitelinksJsonLd) }}
      />
      <MegaMenu />

      <div className="dev-content-wrap">
        {/* Breadcrumb */}
        <nav className="dev-breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/exams">Mock Test</Link>
          <span>/</span>
          <Link href={`/exams/${exam}`}>{examInfo.title}</Link>
          <span>/</span>
          <strong className="dev-current-crumb">{levelInfo.name}</strong>
        </nav>

        {/* Hero Card */}
        <section className={`dev-hero-card ${examInfo.tone}`}>
          <div className="dev-badge-row">
            <span className="dev-status-badge">✓ 2026 PATTERN MAPPED</span>
            <span className="dev-exam-badge">{examInfo.title}</span>
            <span style={{ fontSize: "11px", color: "#64748b", fontWeight: 700 }}>
              Updated Today
            </span>
          </div>

          <h1>
            {examInfo.title} {levelInfo.name}
            <br />
            <em>{levelInfo.hindiKicker} Full Mock Test Series</em>
          </h1>

          <p className="dev-description">
            The {examInfo.title} {levelInfo.name} Mock Test Series 2026 is designed for candidates who have completed a significant portion of the syllabus. Practice full-length 150-question bilingual tests with instant AIR rank and AI Doubt Tutor.
          </p>

          <div style={{ margin: "20px 0 28px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link
              href={`/exams/${exam}#practice-tests-section`}
              style={{
                background: "linear-gradient(135deg, #0f766e 0%, #047857 100%)",
                color: "#ffffff",
                padding: "12px 22px",
                borderRadius: "8px",
                fontWeight: 800,
                fontSize: "14px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 4px 12px rgba(15, 118, 110, 0.35)",
              }}
            >
              <span>Start Free Online Practice Tests</span>
              <span>⚡</span>
            </Link>

            <Link
              href={`/pyq?exam=${exam}`}
              style={{
                background: "#ffffff",
                color: "#0f172a",
                border: "1px solid #cbd5e1",
                padding: "12px 20px",
                borderRadius: "8px",
                fontWeight: 700,
                fontSize: "14px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <span>Download Solved PYQ Papers</span>
              <span>📄</span>
            </Link>
          </div>

          <div className="dev-notify-box">
            <h4>Get notified when new test papers are added to this track:</h4>
            <EarlyAccessNotifyForm
              buttonText="Notify Me When Ready 🔔"
              successMessage="Thank you! You will be notified as soon as new mock papers go live."
            />
            <small className="dev-privacy-note">🔒 No spam. We will only email you when tests for this syllabus are published.</small>
          </div>
        </section>

        {/* Available Live Series Grid */}
        <section className="dev-available-section">
          <div className="dev-section-heading">
            <div>
              <span className="kicker">READY TO PRACTICE NOW</span>
              <h2>Explore Live Test Series</h2>
            </div>
            <Link href="/exams" className="text-link">
              View all exams directory ↗
            </Link>
          </div>

          <div className="dev-exams-grid">
            <Link href="/exams/bpsc-tre-4" className="dev-exam-card saffron">
              <span className="dev-card-icon">✦</span>
              <h3>BPSC TRE 4.0</h3>
              <p>General Studies &amp; Teaching Aptitude Full Mocks</p>
              <span className="dev-card-link">Start practice →</span>
            </Link>

            <Link href="/exams/bihar-stet" className="dev-exam-card blue">
              <span className="dev-card-icon">◒</span>
              <h3>Bihar STET</h3>
              <p>Pedagogy, Art of Teaching &amp; Subject Practice</p>
              <span className="dev-card-link">Start practice →</span>
            </Link>
          </div>
        </section>
      </div>

      <footer className="footer">
        <Link className="logo" href="/">
          <span className="logo-mark">S</span>
          <span>Sarkari Practice<span className="logo-dot">.</span></span>
        </Link>
        <p>Find your exam. Find your focus. Find your way forward.</p>
        <div className="footer-links">
          <Link href="/exams">Exams</Link>
          <Link href="/plans">Plans</Link>
          <Link href="/notifications">Notifications</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Support</Link>
        </div>
        <small>© 2026 Sarkari Practice · Privacy · Terms</small>
      </footer>
    </main>
  );
}
