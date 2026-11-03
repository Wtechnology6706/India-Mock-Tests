"use client";

import { useState, useEffect } from "react";
import type {
  JobUpdate,
  JobCategory,
  JobStatus,
  JobTemplate,
  JobUpdateInput,
} from "../../lib/job-types";
import { jobTemplates } from "../../lib/job-types";

export default function JobUpdatesManager() {
  const [jobs, setJobs] = useState<JobUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Filter & Search
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>("All");

  // Form State
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [showFormModal, setShowFormModal] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>("template-bpsc-tre");

  const initialFormState: JobUpdateInput = {
    title: "",
    shortTitle: "",
    organization: "",
    postName: "",
    category: "Teaching",
    status: "Apply Online",
    badgeText: "",
    startDate: "",
    lastDate: "",
    lastDateFee: "",
    examDate: "",
    admitCardDate: "",
    eligibilitySummary: "",
    totalVacancies: "",
    ageLimit: "",
    applicationFee: {
      general: "₹750",
      scStPwD: "₹200",
      female: "₹200",
      paymentMode: "Online Debit/Credit Card, Net Banking or UPI",
    },
    imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=200&auto=format&fit=crop&q=80",
    applyOnlineUrl: "",
    notificationPdfUrl: "",
    officialWebsiteUrl: "",
    mockTestUrl: "/exams",
    fullDetails: "",
    isFeatured: false,
    published: true,
  };

  const [formData, setFormData] = useState<JobUpdateInput>(initialFormState);

  async function fetchJobs() {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/jobs");
      const data = await res.json();
      if (data.success && Array.isArray(data.jobs)) {
        setJobs(data.jobs);
      }
    } catch {
      setFeedback({ type: "error", message: "Failed to connect to jobs database." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchJobs();
  }, []);

  function handleApplyTemplate(templateId: string) {
    const template = jobTemplates.find((t) => t.id === templateId);
    if (!template) return;

    setFormData((prev) => ({
      ...prev,
      ...template.defaultData,
      title: template.defaultData.organization ? `${template.defaultData.organization} Recruitment 2026 Online Form` : prev.title,
      shortTitle: template.defaultData.postName || prev.shortTitle,
    }));

    setFeedback({
      type: "success",
      message: `✓ Loaded template: ${template.label}. Fill dates and vacancy details.`,
    });
    setTimeout(() => setFeedback(null), 4000);
  }

  function handleEditClick(job: JobUpdate) {
    setEditingJobId(job.id);
    setFormData({
      title: job.title,
      slug: job.slug,
      shortTitle: job.shortTitle,
      organization: job.organization,
      postName: job.postName,
      category: job.category,
      status: job.status,
      badgeText: job.badgeText,
      startDate: job.startDate,
      lastDate: job.lastDate,
      lastDateFee: job.lastDateFee || "",
      examDate: job.examDate || "",
      admitCardDate: job.admitCardDate || "",
      eligibilitySummary: job.eligibilitySummary,
      totalVacancies: job.totalVacancies,
      ageLimit: job.ageLimit || "",
      applicationFee: job.applicationFee || { general: "₹0", scStPwD: "₹0", female: "₹0" },
      imageUrl: job.imageUrl,
      applyOnlineUrl: job.applyOnlineUrl || "",
      notificationPdfUrl: job.notificationPdfUrl || "",
      officialWebsiteUrl: job.officialWebsiteUrl || "",
      mockTestUrl: job.mockTestUrl || "",
      fullDetails: job.fullDetails || "",
      isFeatured: job.isFeatured,
      published: job.published,
    });
    setShowFormModal(true);
  }

  function handleAddNewClick() {
    setEditingJobId(null);
    setFormData(initialFormState);
    handleApplyTemplate("template-bpsc-tre");
    setShowFormModal(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const url = "/api/admin/jobs";
      const method = editingJobId ? "PUT" : "POST";
      const payload = editingJobId ? { ...formData, id: editingJobId } : formData;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to save job update.");
      }

      setFeedback({
        type: "success",
        message: editingJobId
          ? "✓ Job notification successfully updated and published live!"
          : "✓ New job update published live to sarkaripractice.com/jobs!",
      });

      setShowFormModal(false);
      setEditingJobId(null);
      fetchJobs();
      setTimeout(() => setFeedback(null), 5000);
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message || "An error occurred." });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`Are you sure you want to permanently delete: "${title}"?`)) return;

    try {
      const res = await fetch(`/api/admin/jobs?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.success) {
        setJobs((prev) => prev.filter((j) => j.id !== id));
        setFeedback({ type: "success", message: "✓ Job deleted successfully." });
      } else {
        throw new Error(data.error || "Failed to delete.");
      }
    } catch (err: any) {
      setFeedback({ type: "error", message: err.message || "Delete failed." });
    }
  }

  async function handleTogglePublish(job: JobUpdate) {
    try {
      const updatedStatus = !job.published;
      const res = await fetch("/api/admin/jobs", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: job.id, published: updatedStatus }),
      });
      if (res.ok) {
        setJobs((prev) =>
          prev.map((j) => (j.id === job.id ? { ...j, published: updatedStatus } : j))
        );
      }
    } catch {
      // Ignore
    }
  }

  const filteredJobs = jobs.filter((j) => {
    const matchesSearch =
      searchTerm === "" ||
      j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.postName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategoryFilter === "All" || j.category === selectedCategoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="admin-module-container">
      {/* Header Bar */}
      <div className="module-header-row">
        <div>
          <span className="kicker">GOVT EXAM NOTIFICATIONS & JOBS TRACKER</span>
          <h2 className="module-title">Latest Exam Updates Manager</h2>
          <p className="module-desc">
            Publish and manage upcoming & live government job notifications, admit cards, eligibility criteria, and form filling deadlines (SarkariResult style with modern UI).
          </p>
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <a
            href="/jobs"
            target="_blank"
            rel="noopener noreferrer"
            className="admin-btn-secondary"
            style={{ textDecoration: "none" }}
          >
            <span>View Live Hub ↗</span>
          </a>
          <button type="button" className="admin-btn-primary" onClick={handleAddNewClick}>
            <span>+ Add New Exam Update</span>
          </button>
        </div>
      </div>

      {/* Global Feedback Banner */}
      {feedback && (
        <div
          style={{
            padding: "12px 18px",
            borderRadius: "8px",
            marginBottom: "20px",
            fontWeight: 700,
            fontSize: "13.5px",
            background: feedback.type === "success" ? "#ecfdf5" : "#fef2f2",
            color: feedback.type === "success" ? "#065f46" : "#991b1b",
            border: `1px solid ${feedback.type === "success" ? "#a7f3d0" : "#fecaca"}`,
          }}
        >
          {feedback.message}
        </div>
      )}

      {/* Quick Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px", marginBottom: "24px" }}>
        <div style={{ background: "#ffffff", padding: "16px 20px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
          <span style={{ fontSize: "12px", color: "#64748b", fontWeight: 700 }}>TOTAL NOTIFICATIONS</span>
          <div style={{ fontSize: "24px", fontWeight: 900, color: "#0f172a", marginTop: "4px" }}>{jobs.length}</div>
        </div>
        <div style={{ background: "#ffffff", padding: "16px 20px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
          <span style={{ fontSize: "12px", color: "#059669", fontWeight: 700 }}>APPLY ONLINE (LIVE)</span>
          <div style={{ fontSize: "24px", fontWeight: 900, color: "#059669", marginTop: "4px" }}>
            {jobs.filter((j) => j.status === "Apply Online" || j.status === "Closing Soon").length}
          </div>
        </div>
        <div style={{ background: "#ffffff", padding: "16px 20px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
          <span style={{ fontSize: "12px", color: "#d97706", fontWeight: 700 }}>UPCOMING NOTIFICATIONS</span>
          <div style={{ fontSize: "24px", fontWeight: 900, color: "#d97706", marginTop: "4px" }}>
            {jobs.filter((j) => j.status === "Upcoming").length}
          </div>
        </div>
        <div style={{ background: "#ffffff", padding: "16px 20px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
          <span style={{ fontSize: "12px", color: "#2563eb", fontWeight: 700 }}>ADMIT CARDS & RESULTS</span>
          <div style={{ fontSize: "24px", fontWeight: 900, color: "#2563eb", marginTop: "4px" }}>
            {jobs.filter((j) => j.status === "Admit Card" || j.status === "Result Declared").length}
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div style={{ background: "#ffffff", padding: "16px", borderRadius: "10px", border: "1px solid #e2e8f0", marginBottom: "20px", display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: "12px", flex: 1, minWidth: "280px" }}>
          <input
            type="text"
            className="admin-search-input"
            placeholder="Search notifications by title, organization or post..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ flex: 1, padding: "10px 14px", border: "1px solid #cbd5e1", borderRadius: "8px", fontSize: "13.5px" }}
          />
          <select
            value={selectedCategoryFilter}
            onChange={(e) => setSelectedCategoryFilter(e.target.value)}
            style={{ padding: "10px 14px", border: "1px solid #cbd5e1", borderRadius: "8px", fontSize: "13.5px", background: "#f8fafc" }}
          >
            <option value="All">All Categories</option>
            <option value="Teaching">Teaching & TET</option>
            <option value="Civil Services & PSC">Civil Services & PSC</option>
            <option value="Police & Defense">Police & Defense</option>
            <option value="SSC & Staff">SSC & Staff</option>
            <option value="Banking & Finance">Banking & Finance</option>
            <option value="Railway">Railway</option>
            <option value="Other State / Central">Other State / Central</option>
          </select>
        </div>
        <div style={{ color: "#64748b", fontSize: "13px", fontWeight: 600 }}>
          Showing {filteredJobs.length} of {jobs.length} updates
        </div>
      </div>

      {/* Jobs Listing Table */}
      <div style={{ background: "#ffffff", borderRadius: "10px", border: "1px solid #e2e8f0", overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13.5px", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", color: "#475569" }}>
              <th style={{ padding: "14px 16px" }}>Exam / Post Details</th>
              <th style={{ padding: "14px 16px" }}>Category</th>
              <th style={{ padding: "14px 16px" }}>Application Dates</th>
              <th style={{ padding: "14px 16px" }}>Vacancies</th>
              <th style={{ padding: "14px 16px" }}>Status</th>
              <th style={{ padding: "14px 16px", textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
                  Loading latest job updates...
                </td>
              </tr>
            ) : filteredJobs.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
                  No job notifications match your search or filter.
                </td>
              </tr>
            ) : (
              filteredJobs.map((job) => (
                <tr key={job.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <img
                        src={job.imageUrl || "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=200&auto=format&fit=crop&q=80"}
                        alt={job.organization}
                        style={{ width: "42px", height: "42px", borderRadius: "8px", objectFit: "cover", border: "1px solid #e2e8f0" }}
                      />
                      <div>
                        <strong style={{ color: "#0f172a", display: "block", fontSize: "14px" }}>
                          {job.title}
                        </strong>
                        <span style={{ color: "#64748b", fontSize: "12px" }}>
                          {job.organization} · {job.postName}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ background: "#f1f5f9", padding: "4px 8px", borderRadius: "6px", fontSize: "12px", fontWeight: 600, color: "#334155" }}>
                      {job.category}
                    </span>
                  </td>
                  <td style={{ padding: "14px 16px", fontSize: "12.5px" }}>
                    <div><strong>From:</strong> {job.startDate || "TBA"}</div>
                    <div style={{ color: "#dc2626" }}><strong>Last:</strong> {job.lastDate || "TBA"}</div>
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ fontWeight: 700, color: "#0f172a", fontSize: "13px" }}>
                      {job.totalVacancies}
                    </span>
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <span
                      style={{
                        padding: "3px 10px",
                        borderRadius: "999px",
                        fontSize: "11.5px",
                        fontWeight: 700,
                        background:
                          job.status === "Apply Online"
                            ? "#ecfdf5"
                            : job.status === "Closing Soon"
                            ? "#fef2f2"
                            : job.status === "Upcoming"
                            ? "#fffbeb"
                            : "#eff6ff",
                        color:
                          job.status === "Apply Online"
                            ? "#059669"
                            : job.status === "Closing Soon"
                            ? "#dc2626"
                            : job.status === "Upcoming"
                            ? "#d97706"
                            : "#2563eb",
                        border: "1px solid currentColor",
                      }}
                    >
                      {job.status}
                    </span>
                  </td>
                  <td style={{ padding: "14px 16px", textAlign: "right" }}>
                    <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                      <a
                        href={`/jobs/${job.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          padding: "6px 10px",
                          borderRadius: "6px",
                          border: "1px solid #cbd5e1",
                          background: "#f8fafc",
                          color: "#334155",
                          textDecoration: "none",
                          fontSize: "12px",
                          fontWeight: 600,
                        }}
                      >
                        👁 View
                      </a>
                      <button
                        type="button"
                        onClick={() => handleEditClick(job)}
                        style={{
                          padding: "6px 10px",
                          borderRadius: "6px",
                          border: "1px solid #0f766e",
                          background: "#f0fdfa",
                          color: "#0f766e",
                          fontSize: "12px",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        ✎ Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(job.id, job.title)}
                        style={{
                          padding: "6px 10px",
                          borderRadius: "6px",
                          border: "1px solid #fecaca",
                          background: "#fef2f2",
                          color: "#dc2626",
                          fontSize: "12px",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal / Form Overlay */}
      {showFormModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(15, 23, 42, 0.65)",
            backdropFilter: "blur(4px)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "#ffffff",
              borderRadius: "14px",
              width: "100%",
              maxWidth: "880px",
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                padding: "20px 24px",
                borderBottom: "1px solid #e2e8f0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "#f8fafc",
                borderTopLeftRadius: "14px",
                borderTopRightRadius: "14px",
              }}
            >
              <div>
                <h3 style={{ margin: 0, fontSize: "18px", color: "#0f172a", fontWeight: 800 }}>
                  {editingJobId ? "Edit Job Notification" : "Publish New Exam / Job Update"}
                </h3>
                <span style={{ fontSize: "12.5px", color: "#64748b" }}>
                  Fields pre-filled via template can be customized anytime.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowFormModal(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  fontSize: "22px",
                  color: "#64748b",
                  cursor: "pointer",
                  padding: "4px 8px",
                }}
              >
                ✕
              </button>
            </div>

            {/* Template Selector Banner (Only for New or reset) */}
            <div style={{ background: "#ecfdf5", padding: "14px 24px", borderBottom: "1px solid #a7f3d0", display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#065f46" }}>
                ⚡ Quick Predefined Templates:
              </span>
              <select
                value={selectedTemplateId}
                onChange={(e) => {
                  setSelectedTemplateId(e.target.value);
                  handleApplyTemplate(e.target.value);
                }}
                style={{
                  padding: "8px 12px",
                  borderRadius: "6px",
                  border: "1px solid #059669",
                  background: "#ffffff",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#065f46",
                }}
              >
                {jobTemplates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
              <span style={{ fontSize: "12px", color: "#047857" }}>
                (Instantly fills eligibility, fees, pattern & details)
              </span>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "18px" }}>
              {/* Row 1: Title & Short Title */}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "14px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                    Full Notification Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. BPSC TRE 4.0 Teacher Recruitment 2026 Online Form"
                    style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13.5px" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                    Short Title (For Compact Card)
                  </label>
                  <input
                    type="text"
                    value={formData.shortTitle}
                    onChange={(e) => setFormData({ ...formData, shortTitle: e.target.value })}
                    placeholder="e.g. BPSC TRE 4.0 (Class 1-12)"
                    style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13.5px" }}
                  />
                </div>
              </div>

              {/* Row 2: Organization & Post Name */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                    Recruitment Authority / Board *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="e.g. Bihar Public Service Commission (BPSC)"
                    style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13.5px" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                    Post / Exam Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.postName}
                    onChange={(e) => setFormData({ ...formData, postName: e.target.value })}
                    placeholder="e.g. School Teacher (PRT, TGT, PGT)"
                    style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13.5px" }}
                  />
                </div>
              </div>

              {/* Row 3: Category, Status & Badge */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as JobCategory })}
                    style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13.5px" }}
                  >
                    <option value="Teaching">Teaching & TET</option>
                    <option value="Civil Services & PSC">Civil Services & PSC</option>
                    <option value="Police & Defense">Police & Defense</option>
                    <option value="SSC & Staff">SSC & Staff</option>
                    <option value="Banking & Finance">Banking & Finance</option>
                    <option value="Railway">Railway</option>
                    <option value="Other State / Central">Other State / Central</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                    Application Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as JobStatus })}
                    style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13.5px" }}
                  >
                    <option value="Apply Online">Apply Online (Live)</option>
                    <option value="Upcoming">Upcoming Notification</option>
                    <option value="Closing Soon">Closing Soon (Last Days)</option>
                    <option value="Admit Card">Admit Card Out</option>
                    <option value="Answer Key">Answer Key Released</option>
                    <option value="Result Declared">Result Declared</option>
                    <option value="Closed">Application Closed</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                    Card Badge Tag
                  </label>
                  <input
                    type="text"
                    value={formData.badgeText}
                    onChange={(e) => setFormData({ ...formData, badgeText: e.target.value })}
                    placeholder="e.g. 🔥 87,000+ Posts / Apply Now"
                    style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13.5px" }}
                  />
                </div>
              </div>

              {/* Row 4: Important Dates */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#334155", marginBottom: "4px" }}>
                    Start Date
                  </label>
                  <input
                    type="text"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    placeholder="15 Nov 2026"
                    style={{ width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#334155", marginBottom: "4px" }}>
                    Last Date
                  </label>
                  <input
                    type="text"
                    value={formData.lastDate}
                    onChange={(e) => setFormData({ ...formData, lastDate: e.target.value })}
                    placeholder="10 Dec 2026"
                    style={{ width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#334155", marginBottom: "4px" }}>
                    Exam Date
                  </label>
                  <input
                    type="text"
                    value={formData.examDate}
                    onChange={(e) => setFormData({ ...formData, examDate: e.target.value })}
                    placeholder="January 2027"
                    style={{ width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#334155", marginBottom: "4px" }}>
                    Total Vacancies
                  </label>
                  <input
                    type="text"
                    value={formData.totalVacancies}
                    onChange={(e) => setFormData({ ...formData, totalVacancies: e.target.value })}
                    placeholder="87,774 Posts"
                    style={{ width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                  />
                </div>
              </div>

              {/* Row 5: Eligibility Summary (1 or 2 liner) */}
              <div>
                <label style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                  Eligibility Summary (1–2 Liner shown directly on Card) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.eligibilitySummary}
                  onChange={(e) => setFormData({ ...formData, eligibilitySummary: e.target.value })}
                  placeholder="e.g. Graduation with B.Ed / D.El.Ed & CTET / STET Paper 1 or 2 as per relevant teaching cadre."
                  style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13.5px" }}
                />
              </div>

              {/* Row 6: Image URL & Direct Links */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                    Organization Logo / Card Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    placeholder="https://..."
                    style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13.5px" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                    Direct Apply Online URL (Official)
                  </label>
                  <input
                    type="url"
                    value={formData.applyOnlineUrl}
                    onChange={(e) => setFormData({ ...formData, applyOnlineUrl: e.target.value })}
                    placeholder="https://onlinebpsc.bihar.gov.in"
                    style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13.5px" }}
                  />
                </div>
              </div>

              {/* Row 7: Notification PDF & Sarkari Practice Mock Test Link */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                    Official Notification PDF URL
                  </label>
                  <input
                    type="url"
                    value={formData.notificationPdfUrl}
                    onChange={(e) => setFormData({ ...formData, notificationPdfUrl: e.target.value })}
                    placeholder="https://bpsc.bih.nic.in/notif.pdf"
                    style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13.5px" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                    Internal Mock Test Link (For Cross-Promotion)
                  </label>
                  <input
                    type="text"
                    value={formData.mockTestUrl}
                    onChange={(e) => setFormData({ ...formData, mockTestUrl: e.target.value })}
                    placeholder="/exams/bpsc-tre-4"
                    style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13.5px" }}
                  />
                </div>
              </div>

              {/* Row 8: Application Fee Breakdown */}
              <div style={{ background: "#f8fafc", padding: "14px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                <span style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#1e293b", marginBottom: "10px" }}>
                  💰 Application Fee Details
                </span>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                  <div>
                    <label style={{ fontSize: "12px", color: "#64748b" }}>General / OBC / Other State</label>
                    <input
                      type="text"
                      value={formData.applicationFee?.general || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          applicationFee: { ...formData.applicationFee, general: e.target.value, scStPwD: formData.applicationFee?.scStPwD || "", female: formData.applicationFee?.female || "" },
                        })
                      }
                      placeholder="₹750"
                      style={{ width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: "12px", color: "#64748b" }}>SC / ST / PwD</label>
                    <input
                      type="text"
                      value={formData.applicationFee?.scStPwD || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          applicationFee: { ...formData.applicationFee, general: formData.applicationFee?.general || "", scStPwD: e.target.value, female: formData.applicationFee?.female || "" },
                        })
                      }
                      placeholder="₹200"
                      style={{ width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: "12px", color: "#64748b" }}>Female (State Domicile)</label>
                    <input
                      type="text"
                      value={formData.applicationFee?.female || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          applicationFee: { ...formData.applicationFee, general: formData.applicationFee?.general || "", scStPwD: formData.applicationFee?.scStPwD || "", female: e.target.value },
                        })
                      }
                      placeholder="₹200"
                      style={{ width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                    />
                  </div>
                </div>
              </div>

              {/* Row 9: Detailed Overview / HTML */}
              <div>
                <label style={{ display: "block", fontSize: "12.5px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                  Detailed Notification Content (HTML or Text for Full Detail Page)
                </label>
                <textarea
                  rows={6}
                  value={formData.fullDetails}
                  onChange={(e) => setFormData({ ...formData, fullDetails: e.target.value })}
                  placeholder="<h3>Detailed Eligibility and Selection Steps</h3>..."
                  style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px", fontFamily: "monospace" }}
                />
              </div>

              {/* Footer Actions */}
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "12px" }}>
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={() => setShowFormModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="admin-btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Publishing..." : editingJobId ? "Save Changes" : "Publish Job Update Live"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
