"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { JobUpdate } from "../../../lib/job-updates-store";

export default function JobDetailClient({ job }: { job: JobUpdate }) {
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setShareUrl(window.location.href);
    }
  }, []);

  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl || window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `🚨 ${job.title}\n\n📅 Last Date: ${job.lastDate}\n👥 Vacancies: ${job.totalVacancies}\n🎓 Eligibility: ${job.eligibilitySummary}\n\nCheck official details & apply here:\n${shareUrl}`
  )}`;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(
    job.title
  )}`;

  return (
    <div>
      {/* Quick Specs Grid */}
      <div className="job-quick-grid">
        {/* Card 1: Application Window */}
        <div className="job-quick-card">
          <span className="job-quick-card-label">📅 Application Window</span>
          <div className="job-quick-card-val" style={{ color: "#0f766e" }}>
            {job.startDate || "TBA"} – {job.lastDate || "TBA"}
          </div>
          <span style={{ fontSize: "12px", color: "#64748b", marginTop: "4px", display: "block" }}>
            Exam Date: <strong>{job.examDate || "To Be Announced"}</strong>
          </span>
        </div>

        {/* Card 2: Vacancies */}
        <div className="job-quick-card">
          <span className="job-quick-card-label">👥 Total Vacancies</span>
          <div className="job-quick-card-val" style={{ color: "#0f172a" }}>
            {job.totalVacancies}
          </div>
          <span style={{ fontSize: "12px", color: "#64748b", marginTop: "4px", display: "block" }}>
            Post: {job.postName}
          </span>
        </div>

        {/* Card 3: Age Limit */}
        <div className="job-quick-card">
          <span className="job-quick-card-label">⏳ Age Limit</span>
          <div className="job-quick-card-val" style={{ color: "#0f172a", fontSize: "14.5px" }}>
            {job.ageLimit || "As per official rules"}
          </div>
          <span style={{ fontSize: "12px", color: "#64748b", marginTop: "4px", display: "block" }}>
            Age relaxations as per government norms
          </span>
        </div>

        {/* Card 4: Application Fee */}
        <div className="job-quick-card">
          <span className="job-quick-card-label">💳 Application Fee</span>
          <div className="job-quick-card-val" style={{ color: "#0f172a", fontSize: "14.5px" }}>
            General: {job.applicationFee?.general || "₹0"}
          </div>
          <span style={{ fontSize: "12px", color: "#64748b", marginTop: "4px", display: "block" }}>
            SC/ST/PwD: {job.applicationFee?.scStPwD || "₹0"} · Female: {job.applicationFee?.female || "₹0"}
          </span>
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "14px",
          padding: "20px 24px",
          marginBottom: "28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <strong style={{ display: "block", color: "#0f172a", fontSize: "15px" }}>
            Ready to Apply for {job.postName}?
          </strong>
          <span style={{ fontSize: "13px", color: "#64748b" }}>
            Official links verified by Sarkari Practice editorial board.
          </span>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {job.applyOnlineUrl && (
            <a
              href={job.applyOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "linear-gradient(135deg, #059669, #047857)",
                color: "#ffffff",
                padding: "10px 20px",
                borderRadius: "8px",
                fontWeight: 800,
                fontSize: "14px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 4px 14px rgba(5, 150, 105, 0.25)",
              }}
            >
              <span>Apply Online Portal</span>
              <span>⚡</span>
            </a>
          )}

          {job.notificationPdfUrl && (
            <a
              href={job.notificationPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#f1f5f9",
                color: "#1e293b",
                border: "1px solid #cbd5e1",
                padding: "10px 18px",
                borderRadius: "8px",
                fontWeight: 700,
                fontSize: "14px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span>Download Notification PDF</span>
              <span>📄</span>
            </a>
          )}

          {job.mockTestUrl && (
            <Link
              href={job.mockTestUrl}
              style={{
                background: "#0f766e",
                color: "#ffffff",
                padding: "10px 18px",
                borderRadius: "8px",
                fontWeight: 700,
                fontSize: "14px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span>Practice CBT Mock Test</span>
              <span>🎯</span>
            </Link>
          )}
        </div>
      </div>

      {/* Eligibility Section Card */}
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "14px",
          padding: "24px",
          marginBottom: "28px",
        }}
      >
        <span style={{ fontSize: "12px", fontWeight: 800, color: "#0f766e", letterSpacing: "0.5px" }}>
          QUALIFICATION CRITERIA
        </span>
        <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#0f172a", margin: "4px 0 14px" }}>
          Eligibility Summary &amp; Essential Qualifications
        </h3>
        <p style={{ fontSize: "14.5px", color: "#334155", lineHeight: 1.7, margin: 0 }}>
          {job.eligibilitySummary}
        </p>
      </div>

      {/* Important Dates Table */}
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "14px",
          padding: "24px",
          marginBottom: "28px",
        }}
      >
        <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#0f172a", margin: "0 0 16px" }}>
          Important Examination Schedule &amp; Fee Details
        </h3>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          <div>
            <strong style={{ display: "block", fontSize: "13.5px", color: "#64748b", marginBottom: "8px" }}>
              Key Dates
            </strong>
            <table className="job-styled-table" style={{ margin: 0 }}>
              <tbody>
                <tr>
                  <td><strong>Online Application Begins:</strong></td>
                  <td>{job.startDate || "To Be Announced"}</td>
                </tr>
                <tr>
                  <td><strong>Last Date for Registration:</strong></td>
                  <td><strong style={{ color: "#dc2626" }}>{job.lastDate || "To Be Announced"}</strong></td>
                </tr>
                <tr>
                  <td><strong>Last Date for Fee Payment:</strong></td>
                  <td>{job.lastDateFee || job.lastDate || "Same as Registration"}</td>
                </tr>
                <tr>
                  <td><strong>Examination Date:</strong></td>
                  <td>{job.examDate || "Will be notified soon"}</td>
                </tr>
                <tr>
                  <td><strong>Admit Card Release:</strong></td>
                  <td>{job.admitCardDate || "1–2 weeks before exam"}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div>
            <strong style={{ display: "block", fontSize: "13.5px", color: "#64748b", marginBottom: "8px" }}>
              Application Fee &amp; Mode
            </strong>
            <table className="job-styled-table" style={{ margin: 0 }}>
              <tbody>
                <tr>
                  <td><strong>General / OBC / Other State:</strong></td>
                  <td>{job.applicationFee?.general || "₹0"}</td>
                </tr>
                <tr>
                  <td><strong>SC / ST / Divyang (PwD):</strong></td>
                  <td>{job.applicationFee?.scStPwD || "₹0"}</td>
                </tr>
                <tr>
                  <td><strong>Female Candidates:</strong></td>
                  <td>{job.applicationFee?.female || "As per category rules"}</td>
                </tr>
                <tr>
                  <td><strong>Payment Gateway:</strong></td>
                  <td>{job.applicationFee?.paymentMode || "Online Debit/Credit Card / UPI"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Full Details Content */}
      {job.fullDetails && (
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "14px",
            padding: "28px",
            marginBottom: "28px",
            lineHeight: 1.7,
            color: "#334155",
          }}
          dangerouslySetInnerHTML={{ __html: job.fullDetails }}
        />
      )}

      {/* Cross-Promotion CBT Mock Test CTA Card */}
      <div
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #0f766e 100%)",
          color: "#ffffff",
          borderRadius: "14px",
          padding: "32px 28px",
          textAlign: "center",
          marginBottom: "32px",
        }}
      >
        <span style={{ fontSize: "11px", fontWeight: 800, background: "rgba(255,255,255,0.2)", padding: "3px 12px", borderRadius: "999px" }}>
          EXAM-DAY SIMULATION ENGINE
        </span>
        <h3 style={{ fontSize: "22px", fontWeight: 800, margin: "14px 0 8px" }}>
          Crack {job.postName} on Your First Attempt
        </h3>
        <p style={{ color: "#cbd5e1", maxWidth: "600px", margin: "0 auto 20px", fontSize: "14.5px" }}>
          Solve full-length CBT mock tests mapped directly to the official 2026 syllabus with instant All India Rank and bilingual step-by-step solutions.
        </p>
        <Link
          href={job.mockTestUrl || "/exams"}
          style={{
            background: "#ffffff",
            color: "#0f766e",
            padding: "12px 24px",
            borderRadius: "8px",
            fontWeight: 800,
            fontSize: "14.5px",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
          }}
        >
          <span>Start Free Mock Test ↗</span>
        </Link>
      </div>

      {/* Social Share Bar */}
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <span style={{ fontSize: "13px", fontWeight: 700, color: "#64748b" }}>
          Share this notification with friends:
        </span>
        <div style={{ display: "flex", gap: "10px" }}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#25D366",
              color: "#ffffff",
              padding: "7px 14px",
              borderRadius: "6px",
              fontSize: "12.5px",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            💬 WhatsApp
          </a>
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#0088cc",
              color: "#ffffff",
              padding: "7px 14px",
              borderRadius: "6px",
              fontSize: "12.5px",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            ✈️ Telegram
          </a>
          <button
            type="button"
            onClick={handleCopyLink}
            style={{
              background: "#f1f5f9",
              border: "1px solid #cbd5e1",
              color: "#334155",
              padding: "7px 14px",
              borderRadius: "6px",
              fontSize: "12.5px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {copied ? "✓ Copied!" : "🔗 Copy Link"}
          </button>
        </div>
      </div>
    </div>
  );
}

