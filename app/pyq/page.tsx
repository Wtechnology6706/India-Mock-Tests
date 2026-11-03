import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-store";
import { getPublishedPYQs } from "@/lib/pyq-store";
import PYQClient from "./PYQClient";
import MegaMenu from "../components/MegaMenu";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Bihar Teacher Exam Previous Year Papers (PYQ) [2026]: Free Solved PDF & CBT Papers",
  description:
    "Download and practice official previous year question papers (PYQ) with answer keys for Bihar STET, BTET, BPSC TRE 1.0, 2.0, 3.0, and CTET. Free bilingual PDF download & online CBT mode.",
  keywords: [
    "bihar stet previous year question paper",
    "bpsc tre pyq solved papers",
    "bihar tet pyq pdf download",
    "ctet previous year question papers",
    "bihar teacher exam solved paper",
    "bpsc tre class 6-8 pyq",
  ],
  alternates: {
    canonical: "https://sarkaripractice.com/pyq",
  },
  openGraph: {
    title: "Bihar Teacher Exam Previous Year Papers (PYQ) [2026]: Free Solved PDF & CBT Papers",
    description:
      "Download and practice official previous year question papers (PYQ) with answer keys for Bihar STET, BTET, BPSC TRE 1.0, 2.0, 3.0, and CTET.",
    url: "https://sarkaripractice.com/pyq",
    siteName: "Sarkari Practice",
    type: "website",
  },
};

export const dynamic = "force-dynamic";

interface PYQPageProps {
  searchParams?: Promise<{ paper?: string; exam?: string }>;
}

export default async function PYQPage({ searchParams }: PYQPageProps) {
  const user = await getCurrentUser();
  const resolvedParams = searchParams ? await searchParams : undefined;
  const paper = resolvedParams?.paper;

  // If user is logged in, open with the layout of dashboard with left navbar
  if (user) {
    if (paper) {
      redirect(`/dashboard?pyqPaper=${encodeURIComponent(paper)}#pyq`);
    } else {
      redirect("/dashboard#pyq");
    }
  }

  const pyqs = await getPublishedPYQs();
  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <MegaMenu />
      <div style={{ flex: 1 }}>
        <PYQClient initialPYQs={pyqs} />
      </div>
      <Footer />
    </main>
  );
}


