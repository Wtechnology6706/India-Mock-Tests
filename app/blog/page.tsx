import { Metadata } from "next";
import { getPublishedBlogs } from "@/lib/blog-store";
import BlogCatalogClient from "./BlogCatalogClient";
import MegaMenu from "../components/MegaMenu";
import Footer from "../components/Footer";
import "./blog.css";

export const metadata: Metadata = {
  title: "Teacher Exam Preparation Tips, Syllabus & Study Plans [2026] | Sarkari Practice Blog",
  description:
    "Free expert study plans, subject-wise preparation tips, eligibility norms, other-state qualifying marks, and 5-option OMR strategies for Bihar Upper Primary, STET, BPSC TRE 4.0 & CTET.",
  keywords: [
    "bihar upper primary teacher preparation tips",
    "bpsc assistant teacher preparation tips",
    "stet qualifying marks for other state",
    "bihar tet mock test",
    "BPSC TRE 4.0 Preparation Strategy",
    "Bihar STET 2026 Eligibility",
    "Score 120 in CTET",
    "Sarkari Exam Blog",
    "Teacher Recruitment Guides India",
    "NCERT SCERT Books for BPSC",
  ],
  alternates: {
    canonical: "https://sarkaripractice.com/blog",
  },
  openGraph: {
    title: "Teacher Exam Preparation Tips, Syllabus & Study Plans [2026] | Sarkari Practice Blog",
    description:
      "Free expert study plans, subject-wise preparation tips, eligibility norms, other-state qualifying marks, and 5-option OMR strategies for Bihar Upper Primary, STET, BPSC TRE 4.0 & CTET.",
    url: "https://sarkaripractice.com/blog",
    siteName: "Sarkari Practice",
    type: "website",
  },
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const blogs = await getPublishedBlogs();

  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <MegaMenu />
      <div style={{ flex: 1 }}>
        <BlogCatalogClient initialBlogs={blogs} />
      </div>
      <Footer />
    </main>
  );
}
