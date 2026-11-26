export type FeaturedExam = {
  slug: string;
  title: string;
  meta: string;
  tests: string;
  badge: string;
  tone: string;
  symbol: string;
  imageUrl?: string;
};

export const featuredExams: FeaturedExam[] = [
  { slug: "bpsc-tre-4", title: "BPSC TRE 4.0", meta: "Teacher Recruitment Exam", tests: "128 tests", badge: "Popular", tone: "saffron", symbol: "✦" },
  { slug: "bihar-stet", title: "Bihar STET", meta: "State Teacher Eligibility Test", tests: "86 tests", badge: "Trending", tone: "blue", symbol: "◒" },
  { slug: "btet", title: "Bihar TET (BTET)", meta: "Bihar Teacher Eligibility Test", tests: "64 tests", badge: "High Demand", tone: "blue", symbol: "✦" },
  { slug: "ctet", title: "CTET", meta: "Central Teacher Eligibility Test", tests: "214 tests", badge: "New series", tone: "mint", symbol: "⌁" },
];

export type ExamDetail = FeaturedExam & {
  description: string;
  questionCount: number;
  duration: string;
  correctMarks: string;
  wrongMarks: string;
  optionCount: number;
  series: { slug: string; name: string; type: string; questions: number; duration: string; access: "Free" | "Premium" }[];
};

export const fallbackExamDetails: Record<string, ExamDetail> = {
  "bpsc-tre-4": {
    ...featuredExams[0],
    description: "Build exam-day confidence with realistic teacher recruitment practice, previous-year patterns, and focused subject tests for Primary (1-5), Middle School (6-8), Secondary (9-10) and PGT (11-12).",
    questionCount: 150,
    duration: "2 hr 30 min",
    correctMarks: "+1",
    wrongMarks: "-0.25",
    optionCount: 5,
    series: [
      { slug: "bpsc-tre-4-general-studies", name: "General Studies: Full Mock 01", type: "Full mock", questions: 150, duration: "150 min", access: "Free" },
      { slug: "bpsc-tre-4-teaching-aptitude", name: "Teaching Aptitude Essentials", type: "Subject test", questions: 50, duration: "45 min", access: "Premium" },
      { slug: "bpsc-tre-4-pyq", name: "Previous Year Questions", type: "PYQ practice", questions: 100, duration: "100 min", access: "Premium" },
    ],
  },
  "bpsc-tre-4-class-6-8": {
    slug: "bpsc-tre-4-class-6-8",
    title: "BPSC TRE 4.0 Class 6-8 (Middle School)",
    meta: "मध्य विद्यालय शिक्षक भर्ती परीक्षा (Upper Primary)",
    tests: "46 tests",
    badge: "Trending",
    tone: "saffron",
    symbol: "✦",
    description: "Crack BPSC TRE 4.0 Middle School (Classes 6-8) with authentic 5-option CBT mock tests. Specialized series for Math, Science, Social Science & Languages with AIR rank.",
    questionCount: 150,
    duration: "2 hr 30 min",
    correctMarks: "+1",
    wrongMarks: "-0.25",
    optionCount: 5,
    series: [
      { slug: "bpsc-tre-4-general-studies", name: "General Studies & Subject: Middle Mock 01", type: "Full mock", questions: 150, duration: "150 min", access: "Free" },
      { slug: "bpsc-tre-4-teaching-aptitude", name: "Teaching Aptitude Essentials", type: "Subject test", questions: 50, duration: "45 min", access: "Premium" },
      { slug: "bpsc-tre-4-pyq", name: "Middle School Previous Year Questions", type: "PYQ practice", questions: 100, duration: "100 min", access: "Premium" },
    ],
  },
  "bpsc-tre-4-primary": {
    slug: "bpsc-tre-4-primary",
    title: "BPSC TRE 4.0 Class 1-5 (Primary Teacher)",
    meta: "प्राथमिक शिक्षक भर्ती परीक्षा (Classes 1-5)",
    tests: "42 tests",
    badge: "High Demand",
    tone: "saffron",
    symbol: "✦",
    description: "Attempt authentic BPSC TRE 4.0 Class 1-5 Primary Teacher CBT mock tests. Full syllabus bilingual test series with instant score & negative marking.",
    questionCount: 150,
    duration: "2 hr 30 min",
    correctMarks: "+1",
    wrongMarks: "-0.25",
    optionCount: 5,
    series: [
      { slug: "bpsc-tre-4-general-studies", name: "Primary Teacher Complete Mock 01", type: "Full mock", questions: 150, duration: "150 min", access: "Free" },
      { slug: "bpsc-tre-4-teaching-aptitude", name: "Teaching Aptitude & Pedagogy", type: "Subject test", questions: 50, duration: "45 min", access: "Premium" },
    ],
  },
  "bihar-stet": {
    ...featuredExams[1],
    description: "Prepare for the Bihar State Teacher Eligibility Test with structured practice across pedagogy, language, and subject knowledge for Paper 1 (Secondary) and Paper 2 (Senior Secondary).",
    questionCount: 150,
    duration: "2 hr 30 min",
    correctMarks: "+1",
    wrongMarks: "No negative marking",
    optionCount: 4,
    series: [
      { slug: "bihar-stet-paper-1", name: "Paper I: Complete Mock 01", type: "Full mock", questions: 150, duration: "150 min", access: "Free" },
      { slug: "bihar-stet-pedagogy", name: "Child Development & Pedagogy", type: "Subject test", questions: 30, duration: "30 min", access: "Premium" },
      { slug: "bihar-stet-pyq", name: "STET Previous Year Solved Paper", type: "PYQ practice", questions: 150, duration: "150 min", access: "Premium" },
    ],
  },
  "bihar-stet-paper-2": {
    slug: "bihar-stet-paper-2",
    title: "Bihar STET Paper 2",
    meta: "उच्च माध्यमिक शिक्षक पात्रता परीक्षा (Class 11-12)",
    tests: "48 tests",
    badge: "Trending",
    tone: "blue",
    symbol: "◒",
    description: "The Bihar STET Paper 2 Full Mock Test 2026 is useful for candidates who have completed a significant portion of the Bihar STET syllabus. Free online CBT practice tests with instant AIR rank, bilingual solutions & AI Tutor.",
    questionCount: 150,
    duration: "2 hr 30 min",
    correctMarks: "+1",
    wrongMarks: "No negative marking",
    optionCount: 4,
    series: [
      { slug: "bihar-stet-paper-1", name: "Paper II: Senior Secondary Complete Mock 01", type: "Full mock", questions: 150, duration: "150 min", access: "Free" },
      { slug: "bihar-stet-pedagogy", name: "Art of Teaching & Pedagogy", type: "Subject test", questions: 50, duration: "45 min", access: "Premium" },
      { slug: "bihar-stet-pyq", name: "STET Paper 2 Previous Year Solved Paper", type: "PYQ practice", questions: 150, duration: "150 min", access: "Premium" },
    ],
  },
  "bihar-stet-paper-1": {
    slug: "bihar-stet-paper-1",
    title: "Bihar STET Paper 1",
    meta: "माध्यमिक शिक्षक पात्रता परीक्षा (Class 9-10)",
    tests: "48 tests",
    badge: "Popular",
    tone: "blue",
    symbol: "◒",
    description: "Practice official syllabus Bihar STET 2026 Paper 1 mock tests. Free online CBT tests for Secondary Teacher (Classes 9-10) with instant AIR rank, bilingual questions & solutions.",
    questionCount: 150,
    duration: "2 hr 30 min",
    correctMarks: "+1",
    wrongMarks: "No negative marking",
    optionCount: 4,
    series: [
      { slug: "bihar-stet-paper-1", name: "Paper I: Complete Mock 01", type: "Full mock", questions: 150, duration: "150 min", access: "Free" },
      { slug: "bihar-stet-pedagogy", name: "Child Development & Pedagogy", type: "Subject test", questions: 30, duration: "30 min", access: "Premium" },
      { slug: "bihar-stet-pyq", name: "STET Paper 1 Previous Year Solved Paper", type: "PYQ practice", questions: 150, duration: "150 min", access: "Premium" },
    ],
  },
  btet: {
    ...featuredExams[2],
    description: "Attempt authentic Bihar TET (BTET) 2026 mock tests. Free online CBT tests for Paper 1 (Primary Classes 1-5) & Paper 2 (Upper Primary Classes 6-8) with instant AIR rank, bilingual questions & solutions.",
    questionCount: 150,
    duration: "2 hr 30 min",
    correctMarks: "+1",
    wrongMarks: "No negative marking",
    optionCount: 4,
    series: [
      { slug: "btet-paper-1-mock-1", name: "BTET Paper 1 (Primary 1-5): Full Mock 01", type: "Full mock", questions: 150, duration: "150 min", access: "Free" },
      { slug: "btet-paper-2-upper-primary", name: "BTET Paper 2 (Upper Primary 6-8): Full Mock 01", type: "Full mock", questions: 150, duration: "150 min", access: "Free" },
      { slug: "btet-cdp-pedagogy", name: "Child Development & Pedagogy Practice", type: "Subject test", questions: 30, duration: "30 min", access: "Premium" },
    ],
  },
  ctet: {
    ...featuredExams[3],
    description: "Sharpen your CTET preparation with clean, focused practice that shows what to revise next for Paper 1 (Primary) and Paper 2 (Elementary).",
    questionCount: 150,
    duration: "2 hr 30 min",
    correctMarks: "+1",
    wrongMarks: "No negative marking",
    optionCount: 4,
    series: [
      { slug: "ctet-paper-1", name: "Paper I: Full Mock 01", type: "Full mock", questions: 150, duration: "150 min", access: "Free" },
      { slug: "ctet-paper-2", name: "Paper II (Elementary 6-8): Full Mock 01", type: "Full mock", questions: 150, duration: "150 min", access: "Free" },
      { slug: "ctet-cdp", name: "CDP Focus Practice", type: "Topic test", questions: 30, duration: "30 min", access: "Premium" },
    ],
  },
  "ctet-paper-1": {
    slug: "ctet-paper-1",
    title: "CTET Paper 1",
    meta: "केंद्रीय शिक्षक पात्रता परीक्षा (Classes 1-5)",
    tests: "84 tests",
    badge: "Popular",
    tone: "mint",
    symbol: "⌁",
    description: "Master CTET July 2026 Paper 1 (Primary Classes 1-5) with bilingual full-length mock tests and CDP topic tests. Real exam interface, instant scoring, and detailed pedagogical explanations.",
    questionCount: 150,
    duration: "2 hr 30 min",
    correctMarks: "+1",
    wrongMarks: "No negative marking",
    optionCount: 4,
    series: [
      { slug: "ctet-paper-1", name: "Paper I: Full Mock 01", type: "Full mock", questions: 150, duration: "150 min", access: "Free" },
      { slug: "ctet-cdp", name: "CDP Focus Practice", type: "Topic test", questions: 30, duration: "30 min", access: "Premium" },
    ],
  },
  "ctet-paper-2": {
    slug: "ctet-paper-2",
    title: "CTET Paper 2",
    meta: "केंद्रीय शिक्षक पात्रता परीक्षा (Classes 6-8)",
    tests: "92 tests",
    badge: "High Demand",
    tone: "mint",
    symbol: "⌁",
    description: "Attempt official pattern CTET July 2026 Paper 2 (Elementary Classes 6-8) CBT mock tests for Math & Science and Social Studies streams with AIR ranking and AI Doubt Tutor.",
    questionCount: 150,
    duration: "2 hr 30 min",
    correctMarks: "+1",
    wrongMarks: "No negative marking",
    optionCount: 4,
    series: [
      { slug: "ctet-paper-2", name: "Paper II (Elementary 6-8): Full Mock 01", type: "Full mock", questions: 150, duration: "150 min", access: "Free" },
      { slug: "ctet-cdp", name: "CDP Pedagogical Analysis", type: "Topic test", questions: 30, duration: "30 min", access: "Premium" },
    ],
  },
};

/**
 * Resolves an exam slug with optional paper/level/track modifier into its canonical or specialized ExamDetail.
 */
export function resolveExamDetails(slug: string, options?: { paper?: string; track?: string; level?: string }): ExamDetail | null {
  const normalized = slug.trim().toLowerCase();

  // 1. Direct exact match in fallbackExamDetails
  if (fallbackExamDetails[normalized]) {
    return fallbackExamDetails[normalized];
  }

  // 2. Query param resolution (e.g. slug="bihar-stet", paper="2")
  if (normalized === "bihar-stet") {
    if (options?.paper === "2") return fallbackExamDetails["bihar-stet-paper-2"];
    if (options?.paper === "1") return fallbackExamDetails["bihar-stet-paper-1"];
  }

  if (normalized === "bpsc-tre-4") {
    if (options?.track?.includes("6-8") || options?.level?.includes("6-8")) return fallbackExamDetails["bpsc-tre-4-class-6-8"];
    if (options?.track?.includes("1-5") || options?.level?.includes("1-5")) return fallbackExamDetails["bpsc-tre-4-primary"];
  }

  if (normalized === "ctet") {
    if (options?.paper === "2") return fallbackExamDetails["ctet-paper-2"];
    if (options?.paper === "1") return fallbackExamDetails["ctet-paper-1"];
  }

  // 3. Fallback to base exam if prefix matches
  if (normalized.startsWith("bihar-stet")) return fallbackExamDetails["bihar-stet"];
  if (normalized.startsWith("bpsc-tre-4")) return fallbackExamDetails["bpsc-tre-4"];
  if (normalized.startsWith("ctet")) return fallbackExamDetails["ctet"];
  if (normalized.startsWith("btet")) return fallbackExamDetails["btet"];

  return null;
}
