import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online CBT Mock Test Series 2026: BPSC TRE, Bihar STET, BTET & CTET",
  description:
    "Practice authentic Computer-Based Test (CBT) mock tests for Bihar STET, BPSC TRE 4.0, BTET, and CTET. Full-length bilingual mock tests with AIR ranking, 5-option OMR simulator & detailed solutions.",
  keywords: [
    "bihar tet mock test",
    "bihar stet mock test series",
    "bpsc tre 4.0 mock test",
    "ctet mock test 2026",
    "online cbt mock test free",
    "bihar teacher recruitment mock test",
    "teaching exam test series india",
  ],
  alternates: {
    canonical: "https://sarkaripractice.com/exams",
  },
  openGraph: {
    title: "Online CBT Mock Test Series 2026: BPSC TRE, Bihar STET & CTET",
    description:
      "Attempt official syllabus-aligned CBT mock tests with instant All India Rank and question-by-question analytics.",
    url: "https://sarkaripractice.com/exams",
    siteName: "Sarkari Practice",
    type: "website",
  },
};

export default function ExamsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

