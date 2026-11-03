"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import type { JobUpdate, JobCategory, JobStatus } from "../../lib/job-updates-store";

interface JobUpdatesClientProps {
  initialJobs: JobUpdate[];
}

export default function JobUpdatesClient({ initialJobs }: JobUpdatesClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const categories: { id: string; label: string; icon: string }[] = [
    { id: "All", label: "All Updates", icon: "🌟" },
    { id: "Teaching", label: "Teaching & TET", icon: "🎓" },
    { id: "Civil Services & PSC", label: "State PSC & UPSC", icon: "🏛️" },
    { id: "Police & Defense", label: "Police & Defense", icon: "👮" },
    { id: "SSC & Staff", label: "SSC & Staff Selection", icon: "💼" },
    { id: "Banking & Finance", label: "Banking & IBPS", icon: "🏦" },
    { id: "Railway", label: "Railway RRB", icon: "🚆" },
  ];

  const statuses: { id: string; label: string }[] = [
    { id: "All", label: "All Statuses" },
    { id: "Apply Online", label: "🟢 Apply Online (Live)" },
    { id: "Closing Soon", label: "🔴 Closing Soon" },
    { id: "Upcoming", label: "🟡 Upcoming" },
    { id: "Admit Card", label: "🔵 Admit Card Out" },
    { id: "Result Declared", label: "🏆 Results" },
  ];

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: initialJobs.length };
    initialJobs.forEach((job) => {
      counts[job.category] = (counts[job.category] || 0) + 1;
    });
    return counts;
  }, [initialJobs]);

  // Filtered jobs
  const filteredJobs = useMemo(() => {
    return initialJobs.filter((job) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.organization.toLowerCase().includes(q) ||
        job.postName.toLowerCase().includes(q) ||
        job.eligibilitySummary.toLowerCase().includes(q);

      const matchesCat = selectedCategory === "All" || job.category === selectedCategory;
      const matchesStatus = selectedStatus === "All" || job.status === selectedStatus;

      return matchesQuery && matchesCat && matchesStatus;
    });
  }, [initialJobs, searchQuery, selectedCategory, selectedStatus]);

  function getStatusClass(status: JobStatus) {
    switch (status) {
      case "Apply Online":
        return "apply-online";
      case "Closing Soon":
        return "closing-soon";
      case "Upcoming":
        return "upcoming";
      case "Admit Card":
        return "admit-card";
      case "Result Declared":
        return "result-declared";
      default:
        return "apply-online";
    }
  }

  return (
    <div>
      {/* Control Panel: Search & Filters */}
      <div className="jobs-filter-panel">
        <div className="jobs-search-row">
          <div className="jobs-search-input-wrap">
            <span className="jobs-search-icon">🔍</span>
            <input
              type="text"
              className="jobs-search-input"
              placeholder="Search exam name, post, qualification, or commission (e.g. BPSC, STET, Police, CTET)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  color: "#94a3b8",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="jobs-cat-pills-row" role="tablist">
          {categories.map((cat) => {
            const count = categoryCounts[cat.id] || 0;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`jobs-cat-pill ${isActive ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                <span className="jobs-cat-pill-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Status Filter Chips */}
        <div className="jobs-status-bar">
          <span className="jobs-status-label">Filter by Phase:</span>
          {statuses.map((st) => (
            <button
              key={st.id}
              type="button"
              className={`jobs-status-chip ${selectedStatus === st.id ? "active" : ""}`}
              onClick={() => setSelectedStatus(st.id)}
            >
              {st.label}
            </button>
          ))}
          {(selectedCategory !== "All" || selectedStatus !== "All" || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedStatus("All");
                setSearchQuery("");
              }}
              style={{
                marginLeft: "auto",
                background: "transparent",
                border: "none",
                color: "#dc2626",
                fontSize: "12px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Reset Filters ↺
            </button>
          )}
        </div>
      </div>

      {/* Results Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", padding: "0 4px" }}>
        <h2 style={{ fontSize: "17px", fontWeight: 800, color: "#1e293b", margin: 0 }}>
          Latest Government Examination Updates ({filteredJobs.length})
        </h2>
        <span style={{ fontSize: "12px", color: "#64748b" }}>
          ⚡ Verified from Official Gazette & Examination Boards
        </span>
      </div>

      {/* Compact Cards List */}
      {filteredJobs.length === 0 ? (
        <div className="jobs-empty-state">
          <div className="jobs-empty-icon">🔎</div>
          <h3 className="jobs-empty-title">No notifications found</h3>
          <p className="jobs-empty-desc">
            We couldn't find any exam updates matching "{searchQuery || selectedCategory}". Try clearing your search filters or browse other categories.
          </p>
          <button
            type="button"
            className="job-btn-view"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedStatus("All");
              setSearchQuery("");
            }}
          >
            Show All Notifications
          </button>
        </div>
      ) : (
        <div className="jobs-compact-list">
          {filteredJobs.map((job) => (
            <article key={job.id} className="job-card-compact">
              {/* Left Side: Logo + Info */}
              <div className="job-card-left">
                <div className="job-card-logo-wrap">
                  <img
                    src={job.imageUrl || "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=200&auto=format&fit=crop&q=80"}
                    alt={job.organization}
                    className="job-card-logo"
                    loading="lazy"
                  />
                </div>

                <div className="job-card-body">
                  <div className="job-card-meta-top">
                    <span className="job-card-org">{job.organization}</span>
                    <span className={`job-status-pill ${getStatusClass(job.status)}`}>
                      {job.status === "Apply Online" && <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#059669", display: "inline-block" }} />}
                      {job.status}
                    </span>
                    {job.badgeText && <span className="job-card-badge">{job.badgeText}</span>}
                  </div>

                  <Link href={`/jobs/${job.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                    <h3 className="job-card-title" title={job.title}>
                      {job.title}
                    </h3>
                  </Link>

                  <div className="job-card-specs-row">
                    <div className="job-card-spec-item date-item">
                      <span>📅 Form Dates:</span>
                      <strong>
                        {job.startDate} to {job.lastDate}
                      </strong>
                    </div>

                    <div className="job-card-spec-item">
                      <span>👥 Vacancies:</span>
                      <strong>{job.totalVacancies}</strong>
                    </div>

                    {job.eligibilitySummary && (
                      <div className="job-card-spec-item eligibility-item" title={job.eligibilitySummary}>
                        <span>🎓 Eligibility:</span>
                        <span>{job.eligibilitySummary}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Side: Quick Action Buttons */}
              <div className="job-card-right">
                <Link href={`/jobs/${job.slug}`} className="job-btn-view">
                  <span>View Details</span>
                  <span>↗</span>
                </Link>

                {job.applyOnlineUrl ? (
                  <a
                    href={job.applyOnlineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="job-btn-apply"
                    title="Direct Official Application Portal"
                  >
                    <span>Apply Link</span>
                    <span>⚡</span>
                  </a>
                ) : job.mockTestUrl ? (
                  <Link href={job.mockTestUrl} className="job-btn-apply" title="Practice Mock Test">
                    <span>Mock Test</span>
                    <span>🎯</span>
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

