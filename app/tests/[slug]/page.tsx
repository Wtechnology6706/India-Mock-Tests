import type { Metadata } from "next";
import Link from "next/link";
import { getTestStartInfo } from "../../../lib/attempt-store";
import { getCurrentUser } from "../../../lib/auth-store";
import { evaluateTestAccess, listExamGroups } from "../../../lib/exam-group-store";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface TestPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: TestPageProps): Promise<Metadata> {
  const { slug } = await params;
  const test = await getTestStartInfo(slug);

  if (!test) {
    return {
      title: "Online CBT Mock Test | Sarkari Practice",
      description: "Practice syllabus-aligned CBT mock tests with instant score & AIR rank.",
    };
  }

  const siteUrl = "https://sarkaripractice.com";
  const canonicalUrl = `${siteUrl}/tests/${slug}`;

  // High-CTR title matching Google search patterns (e.g. Testbook / Adda247 format)
  const seoTitle = `${test.name}: Free CBT Mock Test 2026, ${test.examTitle} Test Series | Sarkari Practice`;
  const seoDesc = `Attempt official pattern ${test.questions}-question CBT mock test for ${test.examTitle}. Practice free online with instant AIR rank, bilingual Hindi/English questions, and AI Doubt Tutor.`;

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

export default async function TestStartPage({ params }: TestPageProps) {
  const { slug } = await params;
  const [test, user, examGroups] = await Promise.all([
    getTestStartInfo(slug),
    getCurrentUser(),
    listExamGroups(),
  ]);

  if (!test) {
    return (
      <main className="simple-page">
        <p>Test not found.</p>
        <Link href="/">Return home</Link>
      </main>
    );
  }

  // Access check using unified evaluateTestAccess (handles free, ultimate, group pass & individual clubbed series)
  const accessEval = evaluateTestAccess(
    user,
    {
      access: test.access,
      exam: test.examTitle,
      examSlug: test.examSlug,
      subjectName: (test as any).subject,
      slug: test.slug,
    },
    examGroups
  );
  const hasAccess = accessEval.hasAccess;
  const isVipSubscribed = hasAccess && !accessEval.isFree;

  const canonicalUrl = `https://sarkaripractice.com/tests/${slug}`;

  // Structured Data: Breadcrumbs
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkaripractice.com" },
      { "@type": "ListItem", position: 2, name: "Exams", item: "https://sarkaripractice.com/exams" },
      { "@type": "ListItem", position: 3, name: test.examTitle, item: `https://sarkaripractice.com/exams/${test.examSlug}` },
      { "@type": "ListItem", position: 4, name: test.name, item: canonicalUrl },
    ],
  };

  // Structured Data: Quiz Schema for Rich Results
  const quizJsonLd = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: `${test.name} - ${test.examTitle}`,
    description: test.description || `Online CBT Mock Test for ${test.examTitle}`,
    timeRequired: test.duration,
    educationalLevel: test.type,
    isAccessibleForFree: test.access === "Free",
    inLanguage: ["hi-IN", "en-IN"],
    datePublished: "2026-10-01T08:00:00Z",
    dateModified: new Date().toISOString(),
    provider: {
      "@type": "EducationalOrganization",
      name: "Sarkari Practice",
      url: "https://sarkaripractice.com",
    },
  };

  return (
    <main className="start-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(quizJsonLd) }}
      />
      <nav className="detail-nav">
        <Link className="logo" href="/">
          <span className="logo-mark">S</span>
          <span>Sarkari Practice<span className="logo-dot">.</span></span>
        </Link>
        <Link className="back-link" href={`/exams/${test.examSlug}`}>
          ← Back to {test.examTitle}
        </Link>
      </nav>
      <section className="start-card">
        <div className="start-top">
          <span className="kicker">
            {test.type.toUpperCase()} · {test.examTitle.toUpperCase()}
          </span>
          <span
            className={test.access === "Free" ? "free-pill" : "premium-pill"}
            title={test.access === "Free" ? "Free Mock Test" : "VIP Pass Test"}
            style={test.access === "Premium" ? { background: "#fef3c7", color: "#b45309", border: "1px solid #fde68a", fontWeight: 800 } : undefined}
          >
            {test.access === "Free" ? "Free" : "👑 VIP Pass"}
          </span>
        </div>
        <h1>{test.name}</h1>
        <p className="detail-lede">
          {test.description || "Take this test in one focused sitting. Your attempt will be bound to the active exam rule profile and scored consistently."}
        </p>
        <div className="start-stats">
          <div>
            <small>QUESTIONS</small>
            <strong>{test.questions}</strong>
          </div>
          <div>
            <small>TIME LIMIT</small>
            <strong>{test.duration}</strong>
          </div>
          <div>
            <small>MARKING</small>
            <strong>{test.correctMarks} / {test.wrongMarks}</strong>
          </div>
          <div>
            <small>OPTIONS</small>
            <strong>A to {String.fromCharCode(64 + test.optionCount)}</strong>
          </div>
        </div>
        <div className="instruction-box">
          <h2>Before you start</h2>
          <p>
            Read each question carefully and use the palette to move between questions. Your responses will be autosaved during the attempt.
          </p>
          <ul>
            <li>Unanswered and marked-for-review are tracked as separate states.</li>
            <li>The server timer is authoritative and the test submits when time expires.</li>
            <li>You will see a response summary before final submission.</li>
          </ul>
        </div>
        {hasAccess ? (
          <Link
            className="start-button"
            href={`/attempt/${test.slug}`}
            style={isVipSubscribed ? { background: "linear-gradient(135deg, #15803d 0%, #166534 100%)", color: "#fff" } : undefined}
          >
            {isVipSubscribed ? "🔓 Start Practice Now " : "Start Test "} <span>→</span>
          </Link>
        ) : (
          <Link
            className="start-button"
            href={`/checkout?plan=sprint&exam=${test.examSlug}`}
            style={{
              background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
              color: "#fff",
              boxShadow: "0 4px 14px rgba(217, 119, 6, 0.35)",
            }}
          >
            🔒 Unlock Test with VIP Pass <span>→</span>
          </Link>
        )}
        <p className="start-note">
          {hasAccess
            ? "You can review the test instructions again before beginning."
            : `Subscribe to Single Exam Sprint Pass or All-Exam Ultimate VIP Pass to unlock full CBT mock tests for ${test.examTitle}.`}
        </p>
      </section>
    </main>
  );
}
