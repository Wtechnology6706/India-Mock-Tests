import Link from "next/link";
import { getPublishedJobUpdates } from "@/lib/job-updates-store";

export default async function LatestJobsBanner() {
  const allJobs = await getPublishedJobUpdates().catch(() => []);
  const featuredJobs = allJobs.slice(0, 4);

  return (
    <section
      style={{
        width: "100%",
        background: "linear-gradient(135deg, #091e2b 0%, #0f3d3e 50%, #064e3b 100%)",
        color: "#ffffff",
        padding: "36px 20px",
        borderTop: "1px solid rgba(16, 185, 129, 0.2)",
        borderBottom: "1px solid rgba(16, 185, 129, 0.2)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle Glow Backdrop */}
      <div
        style={{
          position: "absolute",
          top: "-50%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "300px",
          background: "radial-gradient(ellipse at center, rgba(16, 185, 129, 0.15), transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "20px",
            marginBottom: "20px",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(16, 185, 129, 0.2)",
                border: "1px solid rgba(16, 185, 129, 0.4)",
                padding: "3px 10px",
                borderRadius: "999px",
                fontSize: "11px",
                fontWeight: 800,
                color: "#34d399",
                letterSpacing: "0.5px",
                marginBottom: "8px",
              }}
            >
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#34d399", display: "inline-block" }} />
              <span>LIVE SARKARI RECRUITMENT RADAR</span>
            </div>

            <h2
              style={{
                fontSize: "clamp(20px, 3vw, 28px)",
                fontWeight: 900,
                margin: "0 0 6px",
                color: "#ffffff",
                letterSpacing: "-0.3px",
              }}
            >
              Latest Exam Updates &amp; Govt Job Notifications [2026]
            </h2>

            <p style={{ color: "#cbd5e1", fontSize: "14px", margin: 0, maxWidth: "680px" }}>
              Track active online applications, last date reminders, category-wise eligibility criteria, and official notification PDFs in real-time.
            </p>
          </div>

          <div>
            <Link
              href="/jobs"
              style={{
                background: "linear-gradient(135deg, #10b981, #059669)",
                color: "#ffffff",
                padding: "12px 24px",
                borderRadius: "10px",
                fontWeight: 800,
                fontSize: "14px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 6px 20px rgba(16, 185, 129, 0.3)",
                transition: "transform 0.15s ease",
              }}
            >
              <span>Explore All Job Updates</span>
              <span>⚡</span>
            </Link>
          </div>
        </div>

        {/* Live Ticker Mini Cards */}
        {featuredJobs.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "12px",
            }}
          >
            {featuredJobs.map((job) => (
              <Link
                key={job.id}
                href={`/jobs/${job.slug}`}
                style={{
                  background: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "10px",
                  padding: "12px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  textDecoration: "none",
                  color: "#ffffff",
                  transition: "background 0.2s, border-color 0.2s",
                }}
              >
                <img
                  src={job.imageUrl || "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=100&auto=format&fit=crop&q=80"}
                  alt={job.organization}
                  style={{ width: "38px", height: "38px", borderRadius: "8px", objectFit: "cover", flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px", marginBottom: "2px" }}>
                    <span style={{ fontSize: "11px", color: "#34d399", fontWeight: 700 }}>
                      {job.organization.split(" ")[0]}
                    </span>
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: 800,
                        padding: "1px 6px",
                        borderRadius: "999px",
                        background: job.status === "Apply Online" ? "#065f46" : "#1e293b",
                        color: job.status === "Apply Online" ? "#a7f3d0" : "#cbd5e1",
                      }}
                    >
                      {job.status}
                    </span>
                  </div>
                  <strong
                    style={{
                      display: "block",
                      fontSize: "13px",
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {job.shortTitle || job.title}
                  </strong>
                  <span style={{ fontSize: "11px", color: "#94a3b8" }}>
                    Last Date: <strong style={{ color: "#f87171" }}>{job.lastDate}</strong> · {job.totalVacancies}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

